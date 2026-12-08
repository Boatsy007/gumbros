import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import type Stripe from "stripe";
import { approvedAreas, earlyBird, subscription, type DeliveryPeriodId, type ProductId } from "@/config/business";
import { isDeliveryPeriod, isProductId, isPurchase, periodLabel, quote, toCents, type Purchase } from "@/lib/pricing";
import { EARLY_BIRD_PROMO_ID, type Sql } from "./db";
import { sessionState, type PaymentGateway, type SessionState } from "./payments";

/** Early bird places are held this long while a customer is in checkout (Stripe's session lasts 30). */
export const RESERVATION_MINUTES = 35;
const CHECKOUT_MINUTES = 30;

export type OrderStatus = "pending" | "paid" | "active" | "expired" | "failed" | "cancelled" | "refunded" | "completed";

export type OrderRow = {
  id: string;
  ref: string;
  created_at: Date;
  kind: "one_off" | "subscription";
  product_id: ProductId;
  m3: number;
  early_bird: boolean;
  unit_amount_cents: number;
  deliveries: number;
  total_cents: number;
  status: OrderStatus;
  reservation_expires_at: Date | null;
  delivery_period: DeliveryPeriodId | null;
  name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  postcode: string;
  access_notes: string;
  stripe_session_id: string | null;
  stripe_payment_intent: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_invoices_paid: number;
  subscription_ends_at: Date | null;
  payment_issue: boolean;
  paid_at: Date | null;
  cancelled_at: Date | null;
  refunded_at: Date | null;
  confirmation_sent_at: Date | null;
  admin_notes: string;
};

export type Deps = {
  sql: Sql;
  gateway: PaymentGateway;
  /** Sends the confirmation email. Returns false if it couldn't be sent (it will be retried on reconcile). */
  sendConfirmation?: (order: OrderRow) => Promise<boolean>;
  now?: () => Date;
};

/* ------------------------------------------------------------------ input */

export type OrderInput = {
  productId: ProductId;
  purchase: Purchase;
  deliveryPeriod: DeliveryPeriodId | null;
  /** The early bird state the customer saw and agreed to. Must match the server's. */
  expectEarlyBird: boolean;
  payNowAck: boolean;
  termsAck: boolean;
  name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  postcode: string;
  accessNotes: string;
};

export type FieldErrors = Partial<Record<keyof OrderInput | "form", string>>;

const validEmail = (e: string) => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(e);
const validPhone = (p: string) => /^[+\d\s()-]+$/.test(p) && p.replace(/\D/g, "").length >= 8 && p.replace(/\D/g, "").length <= 12;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

/** Suburb must be an approved delivery area and the postcode must be that suburb's postcode. */
export function eligibleArea(suburb: string, postcode: string) {
  const s = suburb.trim().toLowerCase();
  return approvedAreas.find((a) => a.suburb.toLowerCase() === s && a.postcode === postcode.trim()) ?? null;
}

export function parseOrderInput(raw: Record<string, unknown>): { ok: true; input: OrderInput } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const productId = raw.productId;
  const purchase = raw.purchase;
  if (!isProductId(productId)) errors.productId = "Choose how much firewood you'd like.";
  if (!isPurchase(purchase)) errors.purchase = "Choose a one-off delivery or the winter subscription.";

  const period = str(raw.deliveryPeriod, 10);
  const deliveryPeriod = purchase === "one-off" ? (isDeliveryPeriod(period) ? period : null) : null;
  if (purchase === "one-off" && !deliveryPeriod) errors.deliveryPeriod = "Choose your delivery month.";

  const name = str(raw.name, 100);
  const email = str(raw.email, 200).toLowerCase();
  const phone = str(raw.phone, 30);
  const address = str(raw.address, 200);
  const suburb = str(raw.suburb, 60);
  const postcode = str(raw.postcode, 4);
  const accessNotes = str(raw.accessNotes, 500);

  if (name.length < 2) errors.name = "Enter your name.";
  if (!validEmail(email)) errors.email = "Enter a valid email address.";
  if (!validPhone(phone)) errors.phone = "Enter a valid phone number.";
  if (address.length < 5) errors.address = "Enter your street address.";
  if (!/^\d{4}$/.test(postcode)) errors.postcode = "Enter a 4-digit postcode.";
  const area = eligibleArea(suburb, postcode);
  if (!area) errors.suburb = "Sorry, we don't deliver there yet. Check the suburb and postcode match one of our delivery areas.";

  const truthy = (v: unknown) => v === true || v === "true" || v === "on";
  const payNowAck = truthy(raw.payNowAck);
  const termsAck = truthy(raw.termsAck);
  if (purchase === "one-off" && !payNowAck) errors.payNowAck = "Please confirm you understand payment is taken now for delivery in winter 2027.";
  if (purchase === "subscription" && !termsAck) errors.termsAck = "Please confirm you understand how the winter subscription works.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    input: {
      productId: productId as ProductId,
      purchase: purchase as Purchase,
      deliveryPeriod,
      expectEarlyBird: truthy(raw.expectEarlyBird),
      payNowAck,
      termsAck,
      name,
      email,
      phone,
      address,
      suburb: area!.suburb,
      postcode: area!.postcode,
      accessNotes,
    },
  };
}

/* ------------------------------------------------------------ early bird */

export type EarlyBirdStatus = { enabled: boolean; cap: number; paid: number; held: number; remaining: number; open: boolean };

/** Paid orders count permanently. Unpaid checkouts hold a place only until their reservation expires. */
async function countEarlyBird(sql: Sql, now: Date) {
  const [row] = await sql<{ paid: number; held: number }[]>`
    select
      count(*) filter (where status = 'paid')::int as paid,
      count(*) filter (where status = 'pending' and reservation_expires_at > ${now})::int as held
    from orders where early_bird`;
  return row!;
}

export async function earlyBirdStatus(sql: Sql, now = new Date()): Promise<EarlyBirdStatus> {
  if (!earlyBird.enabled) return { enabled: false, cap: earlyBird.cap, paid: 0, held: 0, remaining: 0, open: false };
  const [promo] = await sql<{ cap: number }[]>`select cap from promotions where id = ${EARLY_BIRD_PROMO_ID}`;
  const cap = promo?.cap ?? earlyBird.cap;
  const { paid, held } = await countEarlyBird(sql, now);
  const remaining = Math.max(0, cap - paid - held);
  return { enabled: true, cap, paid, held, remaining, open: remaining > 0 };
}

/* -------------------------------------------------------------- checkout */

export type CreateResult =
  | { ok: true; url: string; ref: string }
  | { ok: false; code: "price_changed"; earlyBird: boolean; message: string }
  | { ok: false; code: "closed" | "payment_error"; message: string };

const makeRef = () => `GF-${randomBytes(4).toString("hex").toUpperCase().slice(0, 6)}`;
const unix = (d: Date) => Math.floor(d.getTime() / 1000);

class PriceChanged extends Error {
  constructor(public earlyBird: boolean) {
    super("price changed");
  }
}

/**
 * Creates a pending order and its Stripe Checkout session. All prices are computed here.
 * The early bird check and the insert run in one transaction holding a row lock on the
 * promotion, so simultaneous checkouts can never allocate more than the cap.
 */
export async function createOrder(deps: Deps, input: OrderInput, baseUrl: string): Promise<CreateResult> {
  const { sql, gateway } = deps;
  const now = deps.now?.() ?? new Date();

  if (input.purchase === "subscription" && now >= new Date(subscription.signupClosesAt)) {
    return { ok: false, code: "closed", message: `${subscription.season} subscription sign-ups have closed.` };
  }

  const orderId = randomUUID();
  const ref = makeRef();
  let order: OrderRow;
  try {
    order = await sql.begin(async (tx) => {
      let eb = false;
      if (input.purchase === "one-off" && earlyBird.enabled) {
        const [promo] = await tx<{ cap: number }[]>`select cap from promotions where id = ${EARLY_BIRD_PROMO_ID} for update`;
        const { paid, held } = await countEarlyBird(tx as unknown as Sql, now);
        eb = paid + held < (promo?.cap ?? 0);
      }
      if (input.purchase === "one-off" && eb !== input.expectEarlyBird) throw new PriceChanged(eb);

      const q = quote(input.productId, input.purchase, eb)!;
      const reservation = new Date(now.getTime() + RESERVATION_MINUTES * 60_000);
      const [row] = await tx<OrderRow[]>`
        insert into orders (id, ref, created_at, updated_at, kind, product_id, m3, early_bird, unit_amount_cents, deliveries, total_cents, status,
          reservation_expires_at, delivery_period, name, email, phone, address, suburb, postcode, access_notes, early_bird_ack_at, terms_ack_at, subscription_ends_at)
        values (${orderId}, ${ref}, ${now}, ${now}, ${input.purchase === "one-off" ? "one_off" : "subscription"}, ${q.product.id}, ${q.product.m3}, ${eb},
          ${toCents(q.perDelivery)}, ${q.deliveries}, ${toCents(q.total)}, 'pending', ${reservation}, ${input.deliveryPeriod},
          ${input.name}, ${input.email}, ${input.phone}, ${input.address}, ${input.suburb}, ${input.postcode}, ${input.accessNotes},
          ${input.payNowAck ? now : null}, ${input.termsAck ? now : null},
          ${input.purchase === "subscription" ? new Date(subscription.endsAt) : null})
        returning *`;
      return row!;
    });
  } catch (e) {
    if (e instanceof PriceChanged) {
      return {
        ok: false,
        code: "price_changed",
        earlyBird: e.earlyBird,
        message: e.earlyBird
          ? "Good news: an early bird place has just opened up, so your price has dropped. Please check the new total and confirm."
          : "The early bird offer has just been fully claimed, so standard pricing now applies. Please check the new total and confirm.",
      };
    }
    throw e;
  }

  const q = quote(order.product_id, input.purchase, order.early_bird)!;
  try {
    const session = await gateway.createCheckout({
      orderId: order.id,
      ref: order.ref,
      kind: order.kind,
      email: order.email,
      description:
        order.kind === "subscription"
          ? `${q.product.name} of red gum, monthly April to August 2027 (5 deliveries, free delivery)`
          : `${q.product.name} of red gum, delivered ${periodLabel(order.delivery_period!)}${order.early_bird ? ", early bird" : ""} (free delivery)`,
      unitAmountCents: order.unit_amount_cents,
      expiresAt: unix(now) + CHECKOUT_MINUTES * 60,
      successUrl: `${baseUrl}/order/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/order/cancelled?ref=${order.ref}`,
      firstChargeAt: order.kind === "subscription" ? unix(new Date(subscription.firstChargeAt)) : undefined,
    });
    await sql`update orders set stripe_session_id = ${session.id}, updated_at = now() where id = ${order.id}`;
    return { ok: true, url: session.url, ref: order.ref };
  } catch (e) {
    // Release the place immediately: a failed checkout must never hold an allocation.
    await sql`update orders set status = 'failed', reservation_expires_at = null, updated_at = now() where id = ${order.id}`;
    console.error("Checkout creation failed", e);
    return { ok: false, code: "payment_error", message: "We couldn't start secure checkout. Nothing has been charged. Please try again." };
  }
}

/* ------------------------------------------------- payment state changes */

/** Applies a completed/expired checkout session. Idempotent: only moves orders forward. */
export async function applySession(sql: Sql, s: SessionState): Promise<OrderRow | null> {
  if (s.status === "expired") {
    const [row] = await sql<OrderRow[]>`
      update orders set status = 'expired', reservation_expires_at = null, updated_at = now()
      where stripe_session_id = ${s.id} and status = 'pending' returning *`;
    return row ?? null;
  }
  if (s.status !== "complete") return null;

  if (s.mode === "subscription") {
    const [row] = await sql<OrderRow[]>`
      update orders set status = 'active', paid_at = coalesce(paid_at, now()), reservation_expires_at = null,
        stripe_customer_id = ${s.customer}, stripe_subscription_id = ${s.subscription}, updated_at = now()
      where stripe_session_id = ${s.id} and status in ('pending', 'expired', 'failed') returning *`;
    return row ?? null;
  }

  if (s.paymentStatus !== "paid") {
    // Delayed payment methods (e.g. bank debit): keep the place held while the payment clears.
    // checkout.session.async_payment_succeeded / _failed settles it either way.
    await sql`update orders set reservation_expires_at = now() + interval '10 days', updated_at = now()
              where stripe_session_id = ${s.id} and status = 'pending'`;
    return null;
  }
  // A paid order is honoured even if its reservation lapsed: Stripe can't complete a session after it expires,
  // and reservations outlast sessions, so this can't push early bird past its cap.
  const [row] = await sql<OrderRow[]>`
    update orders set status = 'paid', paid_at = coalesce(paid_at, now()), reservation_expires_at = null,
      stripe_payment_intent = ${s.paymentIntent}, stripe_customer_id = ${s.customer}, updated_at = now()
    where stripe_session_id = ${s.id} and status in ('pending', 'expired', 'failed') returning *`;
  return row ?? null;
}

/** Sends the confirmation once. The claim is atomic, so duplicate webhooks never double-send. */
export async function confirmOnce(deps: Deps, order: OrderRow) {
  if (!deps.sendConfirmation || !["paid", "active"].includes(order.status)) return;
  const [claimed] = await deps.sql<OrderRow[]>`
    update orders set confirmation_sent_at = now() where id = ${order.id} and confirmation_sent_at is null returning *`;
  if (!claimed) return;
  const sent = await deps.sendConfirmation(claimed).catch(() => false);
  if (!sent) await deps.sql`update orders set confirmation_sent_at = null where id = ${order.id}`;
}

async function afterActivation(deps: Deps, order: OrderRow | null) {
  if (!order) return;
  if (order.kind === "subscription" && order.status === "active" && order.stripe_subscription_id) {
    await deps.gateway.scheduleSubscriptionEnd(order.stripe_subscription_id, unix(new Date(subscription.endsAt)));
  }
  await confirmOnce(deps, order);
}

export type WebhookResult = "processed" | "duplicate" | "ignored";

const objId = (v: unknown) => (typeof v === "string" ? v : v && typeof v === "object" && "id" in v ? String((v as { id: string }).id) : null);

/**
 * Handles a verified Stripe event exactly once. The event id is recorded in the same
 * transaction as the order change, so a failure rolls both back and Stripe's retry is processed.
 */
export async function handleStripeEvent(deps: Deps, event: Stripe.Event): Promise<WebhookResult> {
  const { sql } = deps;
  let activated: OrderRow | null = null;

  const result = await sql.begin(async (txRaw) => {
    const tx = txRaw as unknown as Sql;
    const [fresh] = await tx`insert into stripe_events (id, type) values (${event.id}, ${event.type}) on conflict (id) do nothing returning id`;
    if (!fresh) return "duplicate" as const;

    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
      case "checkout.session.expired": {
        activated = await applySession(tx, sessionState(event.data.object));
        return "processed" as const;
      }
      case "checkout.session.async_payment_failed": {
        await tx`update orders set status = 'failed', reservation_expires_at = null, updated_at = now()
                 where stripe_session_id = ${event.data.object.id} and status = 'pending'`;
        return "processed" as const;
      }
      case "charge.refunded": {
        const charge = event.data.object;
        if (charge.refunded) {
          await tx`update orders set status = 'refunded', refunded_at = coalesce(refunded_at, now()), updated_at = now()
                   where stripe_payment_intent = ${objId(charge.payment_intent)} and status in ('paid', 'cancelled')`;
        }
        return "processed" as const;
      }
      case "invoice.paid":
      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice & { subscription?: unknown };
        const subId = objId(invoice.parent?.subscription_details?.subscription) ?? objId(invoice.subscription);
        if (!subId) return "ignored" as const;
        if (event.type === "invoice.paid" && invoice.amount_paid > 0) {
          await tx`update orders set subscription_invoices_paid = subscription_invoices_paid + 1, payment_issue = false, updated_at = now()
                   where stripe_subscription_id = ${subId}`;
        } else if (event.type === "invoice.payment_failed") {
          await tx`update orders set payment_issue = true, updated_at = now() where stripe_subscription_id = ${subId}`;
        }
        return "processed" as const;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object;
        const endedAt = new Date((sub.ended_at ?? sub.canceled_at ?? Math.floor(Date.now() / 1000)) * 1000);
        const scheduledEnd = new Date(subscription.endsAt);
        const status = endedAt.getTime() >= scheduledEnd.getTime() - 86_400_000 ? "completed" : "cancelled";
        await tx`update orders set status = ${status}, cancelled_at = case when ${status} = 'cancelled' then coalesce(cancelled_at, now()) else cancelled_at end,
                   updated_at = now() where stripe_subscription_id = ${sub.id} and status = 'active'`;
        return "processed" as const;
      }
      default:
        return "ignored" as const;
    }
  });

  if (result === "processed") await afterActivation(deps, activated);
  return result;
}

/** Brings an order up to date from Stripe directly (confirmation page, admin, missed webhooks). */
export async function reconcileSession(deps: Deps, sessionId: string): Promise<OrderRow | null> {
  const state = await deps.gateway.retrieveSession(sessionId);
  const changed = await applySession(deps.sql, state);
  await afterActivation(deps, changed);
  const [row] = await deps.sql<OrderRow[]>`select * from orders where stripe_session_id = ${sessionId}`;
  if (row && !changed) await confirmOnce(deps, row);
  return row ?? null;
}

/** Customer left checkout: end the Stripe session and release any early bird place straight away. */
export async function abandonCheckout(deps: Deps, ref: string) {
  const [order] = await deps.sql<OrderRow[]>`select * from orders where ref = ${ref} and status = 'pending'`;
  if (!order?.stripe_session_id) return;
  await deps.gateway.expireSession(order.stripe_session_id);
  await reconcileSession(deps, order.stripe_session_id);
}

/* ------------------------------------------------------------------ admin */

export async function refundOrder(deps: Deps, orderId: string) {
  const [order] = await deps.sql<OrderRow[]>`select * from orders where id = ${orderId}`;
  if (!order || order.kind !== "one_off" || order.status !== "paid" || !order.stripe_payment_intent) {
    return { ok: false as const, message: "Only paid one-off orders can be refunded here." };
  }
  await deps.gateway.refund(order.stripe_payment_intent, `refund-${order.id}`);
  // Marked refunded now; the charge.refunded webhook confirms it.
  await deps.sql`update orders set status = 'refunded', refunded_at = now(), updated_at = now() where id = ${order.id} and status = 'paid'`;
  return { ok: true as const, message: `Refund issued for ${order.ref}.` };
}

export async function cancelSubscriptionOrder(deps: Deps, orderId: string) {
  const [order] = await deps.sql<OrderRow[]>`select * from orders where id = ${orderId}`;
  if (!order || order.kind !== "subscription" || order.status !== "active" || !order.stripe_subscription_id) {
    return { ok: false as const, message: "Only active subscriptions can be cancelled here." };
  }
  await deps.gateway.cancelSubscription(order.stripe_subscription_id);
  await deps.sql`update orders set status = 'cancelled', cancelled_at = now(), updated_at = now() where id = ${order.id} and status = 'active'`;
  return { ok: true as const, message: `Subscription ${order.ref} cancelled. No further charges will be taken.` };
}

/** Cubic metres to deliver each month: paid one-off orders plus every active subscription. */
export async function monthlyForecast(sql: Sql) {
  const oneOff = await sql<{ period: string; m3: number; orders: number }[]>`
    select delivery_period as period, sum(m3)::int as m3, count(*)::int as orders
    from orders where kind = 'one_off' and status = 'paid' group by delivery_period`;
  const [subs] = await sql<{ m3: number; subscribers: number }[]>`
    select coalesce(sum(m3), 0)::int as m3, count(*)::int as subscribers from orders where kind = 'subscription' and status = 'active'`;
  return subscription.months.map((month) => {
    const o = oneOff.find((r) => r.period === month);
    return {
      month,
      label: periodLabel(month),
      oneOffM3: o?.m3 ?? 0,
      oneOffOrders: o?.orders ?? 0,
      subscriptionM3: subs?.m3 ?? 0,
      subscribers: subs?.subscribers ?? 0,
      totalM3: (o?.m3 ?? 0) + (subs?.m3 ?? 0),
    };
  });
}
