/**
 * Order, pricing and payment tests. Needs a throwaway Postgres database:
 *   TEST_DATABASE_URL=postgres://... npm test
 * The Stripe gateway test also uses stripe-mock if STRIPE_MOCK_PORT is set.
 */
import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import postgres from "postgres";
import Stripe from "stripe";
import { earlyBird, products, subscription } from "@/config/business";
import { gstOf, quote } from "@/lib/pricing";
import { ensureSchema, EARLY_BIRD_PROMO_ID, type Sql } from "@/lib/server/db";
import {
  abandonCheckout,
  createOrder,
  earlyBirdStatus,
  handleStripeEvent,
  monthlyForecast,
  parseOrderInput,
  reconcileSession,
  refundOrder,
  type Deps,
  type OrderInput,
  type OrderRow,
} from "@/lib/server/orders";
import { StripeGateway, type CheckoutRequest, type PaymentGateway, type SessionState } from "@/lib/server/payments";

const DB = process.env.TEST_DATABASE_URL;
const skip = !DB && "TEST_DATABASE_URL not set";

/* ------------------------------------------------------------- pricing */

describe("pricing", () => {
  const p = (id: string) => products.find((x) => x.id === id)!;

  test("standard one-off prices and bulk savings", () => {
    assert.deepEqual(products.map((x) => [x.m3, x.price]), [[1, 297], [2, 547], [3, 777]]);
    assert.equal(quote("2m3", "one-off", false)!.bulkSaving, 47);
    assert.equal(quote("3m3", "one-off", false)!.bulkSaving, 114);
    assert.equal(quote("1m3", "one-off", false)!.total, 297);
  });

  test("early bird is $50 off one-off orders only", () => {
    assert.deepEqual(["1m3", "2m3", "3m3"].map((id) => quote(id, "one-off", true)!.total), [247, 497, 727]);
    for (const id of ["1m3", "2m3", "3m3"]) {
      assert.equal(quote(id, "one-off", true)!.saving, 50);
      const sub = quote(id, "subscription", true)!; // early bird can't combine with subscription
      assert.equal(sub.earlyBird, false);
      assert.equal(sub.perDelivery, p(id).subscriptionPrice);
    }
  });

  test("subscription: $30 off each of 5 deliveries, $150 a season", () => {
    const expected: Record<string, [number, number]> = { "1m3": [267, 1335], "2m3": [517, 2585], "3m3": [747, 3735] };
    for (const [id, [per, total]] of Object.entries(expected)) {
      const q = quote(id, "subscription", false)!;
      assert.equal(q.perDelivery, per);
      assert.equal(q.deliveries, 5);
      assert.equal(q.total, total);
      assert.equal(q.saving, 150);
      assert.equal(p(id).price - p(id).subscriptionPrice, 30);
    }
    assert.equal(subscription.deliveries, 5);
    assert.equal(subscription.autoRenews, false);
  });

  test("GST is 1/11 of the GST-inclusive price", () => {
    assert.equal(gstOf(297), 27);
    assert.equal(gstOf(247), 22.45);
    assert.equal(gstOf(1335), 121.36);
    assert.equal(quote("3m3", "one-off", false)!.gst, 70.64);
  });

  test("unknown products are rejected", () => {
    assert.equal(quote("4m3", "one-off", false), null);
  });
});

/* ----------------------------------------------------- input validation */

const base = {
  productId: "1m3",
  purchase: "one-off",
  deliveryPeriod: "2027-05",
  expectEarlyBird: "true",
  payNowAck: "on",
  name: "Sam Citizen",
  email: "sam@example.com",
  phone: "0400 000 000",
  address: "1 Test Street",
  suburb: "Traralgon",
  postcode: "3844",
  accessNotes: "Side gate",
};

describe("order input", () => {
  test("accepts a valid one-off order in an approved area", () => {
    const r = parseOrderInput(base);
    assert.equal(r.ok, true);
  });
  test("suburb and postcode must match an approved area", () => {
    for (const [suburb, postcode] of [["Traralgon", "3840"], ["Sale", "3850"], ["Melbourne", "3000"]]) {
      const r = parseOrderInput({ ...base, suburb, postcode });
      assert.equal(r.ok, false);
      if (!r.ok) assert.ok(r.errors.suburb);
    }
    assert.equal(parseOrderInput({ ...base, suburb: "tyers", postcode: "3844" }).ok, true);
  });
  test("one-off orders need a delivery month and pay-now acknowledgement", () => {
    const r = parseOrderInput({ ...base, deliveryPeriod: "2027-12", payNowAck: "" });
    assert.equal(r.ok, false);
    if (!r.ok) {
      assert.ok(r.errors.deliveryPeriod);
      assert.ok(r.errors.payNowAck);
    }
  });
  test("subscriptions need the terms acknowledgement", () => {
    const r = parseOrderInput({ ...base, purchase: "subscription", deliveryPeriod: "" });
    assert.equal(r.ok, false);
    assert.equal(parseOrderInput({ ...base, purchase: "subscription", termsAck: "on" }).ok, true);
  });
});

/* ------------------------------------------------------ database + flow */

class FakeGateway implements PaymentGateway {
  sessions = new Map<string, SessionState & { req: CheckoutRequest }>();
  failNext = false;
  ended: [string, number][] = [];
  refunds: string[] = [];
  n = 0;
  async createCheckout(req: CheckoutRequest) {
    if (this.failNext) {
      this.failNext = false;
      throw new Error("stripe down");
    }
    const id = `cs_test_${++this.n}`;
    this.sessions.set(id, { id, mode: req.kind === "subscription" ? "subscription" : "payment", status: "open", paymentStatus: "unpaid", orderId: req.orderId, paymentIntent: null, customer: null, subscription: null, req });
    return { id, url: `https://checkout.stripe.test/${id}` };
  }
  async retrieveSession(id: string) {
    return this.sessions.get(id)!;
  }
  async expireSession(id: string) {
    const s = this.sessions.get(id)!;
    if (s.status === "open") s.status = "expired";
  }
  async refund(pi: string) {
    this.refunds.push(pi);
  }
  async scheduleSubscriptionEnd(id: string, at: number) {
    this.ended.push([id, at]);
  }
  async cancelSubscription() {}
  constructEvent(): Stripe.Event {
    throw new Error("unused");
  }
  /** Simulates the customer paying. */
  pay(id: string) {
    const s = this.sessions.get(id)!;
    s.status = "complete";
    if (s.mode === "subscription") {
      s.paymentStatus = "no_payment_required";
      s.subscription = `sub_${id}`;
    } else {
      s.paymentStatus = "paid";
      s.paymentIntent = `pi_${id}`;
    }
    s.customer = `cus_${id}`;
    return s;
  }
}

const event = (id: string, type: string, object: Record<string, unknown>) => ({ id, type, data: { object } }) as unknown as Stripe.Event;
const sessionObject = (s: SessionState) => ({
  id: s.id,
  object: "checkout.session",
  mode: s.mode,
  status: s.status,
  payment_status: s.paymentStatus,
  metadata: { order_id: s.orderId },
  client_reference_id: s.orderId,
  payment_intent: s.paymentIntent,
  customer: s.customer,
  subscription: s.subscription,
});

describe("orders (database)", { skip }, () => {
  let sql: Sql;
  let gw: FakeGateway;
  let sent: string[];
  let clock: Date;
  let deps: Deps;

  const input = (over: Partial<Record<string, unknown>> = {}) => {
    const r = parseOrderInput({ ...base, ...over });
    if (!r.ok) throw new Error(JSON.stringify(r.errors));
    return r.input as OrderInput;
  };
  const order = async (ref: string) => (await sql<OrderRow[]>`select * from orders where ref = ${ref}`)[0]!;

  before(async () => {
    sql = postgres(DB!, { max: 40, onnotice: () => {} });
    await sql`drop table if exists orders, promotions, stripe_events`;
    await ensureSchema(sql);
  });
  after(async () => {
    await sql.end();
  });
  beforeEach(async () => {
    await sql`truncate orders, stripe_events`;
    await sql`update promotions set cap = ${earlyBird.cap} where id = ${EARLY_BIRD_PROMO_ID}`;
    gw = new FakeGateway();
    sent = [];
    clock = new Date("2026-12-10T00:00:00Z");
    deps = { sql, gateway: gw, now: () => clock, sendConfirmation: async (o) => (sent.push(o.ref), true) };
  });

  test("server computes the charged amount, never the browser", async () => {
    const r = await createOrder(deps, { ...input(), productId: "3m3" }, "https://x.test");
    assert.ok(r.ok);
    const s = [...gw.sessions.values()][0]!;
    assert.equal(s.req.unitAmountCents, 72700);
    const o = await order(r.ok ? r.ref : "");
    assert.equal(o.total_cents, 72700);
    assert.equal(o.early_bird, true);
  });

  test("150 simultaneous early bird checkouts allocate exactly 100", async () => {
    const results = await Promise.all(Array.from({ length: 150 }, () => createOrder(deps, input(), "https://x.test")));
    assert.equal(results.filter((r) => r.ok).length, 100);
    assert.equal(results.filter((r) => !r.ok && r.code === "price_changed").length, 50);
    const st = await earlyBirdStatus(sql, clock);
    assert.equal(st.held, 100);
    assert.equal(st.remaining, 0);
    assert.equal(st.open, false);
    // Standard-price orders still go through once early bird is full.
    const std = await createOrder(deps, input({ expectEarlyBird: "" }), "https://x.test");
    assert.ok(std.ok);
    assert.equal((await order(std.ok ? std.ref : "")).total_cents, 29700);
  });

  test("abandoned and expired checkouts release their places", async () => {
    await sql`update promotions set cap = 2 where id = ${EARLY_BIRD_PROMO_ID}`;
    const a = await createOrder(deps, input(), "https://x.test");
    const b = await createOrder(deps, input(), "https://x.test");
    assert.ok(a.ok && b.ok);
    assert.equal((await createOrder(deps, input(), "https://x.test")).ok, false);

    // Customer cancels out of Stripe: place freed immediately.
    await abandonCheckout(deps, a.ok ? a.ref : "");
    assert.equal((await order(a.ok ? a.ref : "")).status, "expired");
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 1);

    // A reservation past its expiry no longer counts, even before Stripe's webhook arrives.
    clock = new Date(clock.getTime() + 36 * 60_000);
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 2);
    assert.ok((await createOrder(deps, input(), "https://x.test")).ok);
  });

  test("a failed checkout creation never consumes a place", async () => {
    await sql`update promotions set cap = 1 where id = ${EARLY_BIRD_PROMO_ID}`;
    gw.failNext = true;
    const r = await createOrder(deps, input(), "https://x.test");
    assert.equal(r.ok, false);
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 1);
    assert.ok((await createOrder(deps, input(), "https://x.test")).ok);
  });

  test("payment webhook marks paid once; duplicates are ignored and email is sent once", async () => {
    const r = await createOrder(deps, input(), "https://x.test");
    assert.ok(r.ok);
    const s = gw.pay([...gw.sessions.keys()][0]!);
    const ev = event("evt_1", "checkout.session.completed", sessionObject(s));
    assert.equal(await handleStripeEvent(deps, ev), "processed");
    assert.equal(await handleStripeEvent(deps, ev), "duplicate");
    const [again1, again2] = await Promise.all([
      handleStripeEvent(deps, event("evt_2", "checkout.session.completed", sessionObject(s))),
      reconcileSession(deps, s.id),
    ]);
    assert.equal(again1, "processed");
    assert.ok(again2);
    const o = await order(r.ok ? r.ref : "");
    assert.equal(o.status, "paid");
    assert.equal(o.stripe_payment_intent, `pi_${s.id}`);
    assert.deepEqual(sent, [o.ref]);
    const st = await earlyBirdStatus(sql, clock);
    assert.equal(st.paid, 1);
    assert.equal(st.held, 0);
  });

  test("paid orders keep their place after the reservation window", async () => {
    await sql`update promotions set cap = 1 where id = ${EARLY_BIRD_PROMO_ID}`;
    const r = await createOrder(deps, input(), "https://x.test");
    const s = gw.pay([...gw.sessions.keys()][0]!);
    await handleStripeEvent(deps, event("evt_p", "checkout.session.completed", sessionObject(s)));
    clock = new Date(clock.getTime() + 24 * 3_600_000);
    assert.equal((await earlyBirdStatus(sql, clock)).open, false);
    assert.ok(r.ok);
  });

  test("expired and failed payments release places", async () => {
    await sql`update promotions set cap = 1 where id = ${EARLY_BIRD_PROMO_ID}`;
    await createOrder(deps, input(), "https://x.test");
    const s = [...gw.sessions.values()][0]!;
    s.status = "expired";
    await handleStripeEvent(deps, event("evt_x", "checkout.session.expired", sessionObject(s)));
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 1);

    await createOrder(deps, input(), "https://x.test");
    const s2 = [...gw.sessions.values()][1]!;
    await handleStripeEvent(deps, event("evt_f", "checkout.session.async_payment_failed", sessionObject(s2)));
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 1);
  });

  test("refunds release the early bird place", async () => {
    await sql`update promotions set cap = 1 where id = ${EARLY_BIRD_PROMO_ID}`;
    const r = await createOrder(deps, input(), "https://x.test");
    const s = gw.pay([...gw.sessions.keys()][0]!);
    await handleStripeEvent(deps, event("evt_a", "checkout.session.completed", sessionObject(s)));
    const o = await order(r.ok ? r.ref : "");
    const res = await refundOrder(deps, o.id);
    assert.ok(res.ok);
    assert.deepEqual(gw.refunds, [`pi_${s.id}`]);
    await handleStripeEvent(deps, event("evt_r", "charge.refunded", { id: "ch_1", refunded: true, payment_intent: `pi_${s.id}` }));
    assert.equal((await order(o.ref)).status, "refunded");
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, 1);
  });

  test("subscriptions: no early bird, end after five months, close before first charge", async () => {
    const r = await createOrder(deps, input({ purchase: "subscription", termsAck: "on", productId: "2m3" }), "https://x.test");
    assert.ok(r.ok);
    const s = gw.pay([...gw.sessions.keys()][0]!);
    assert.equal(s.req.unitAmountCents, 51700);
    assert.equal(s.req.firstChargeAt, Date.parse(subscription.firstChargeAt) / 1000);
    await handleStripeEvent(deps, event("evt_s", "checkout.session.completed", sessionObject(s)));
    const o = await order(r.ok ? r.ref : "");
    assert.equal(o.status, "active");
    assert.equal(o.early_bird, false);
    assert.equal(o.total_cents, 258500);
    assert.deepEqual(gw.ended, [[`sub_${s.id}`, Date.parse(subscription.endsAt) / 1000]]);
    assert.equal((await earlyBirdStatus(sql, clock)).remaining, earlyBird.cap);

    clock = new Date(subscription.signupClosesAt);
    const late = await createOrder(deps, input({ purchase: "subscription", termsAck: "on" }), "https://x.test");
    assert.equal(late.ok, false);
  });

  test("monthly forecast adds one-off orders to every active subscription", async () => {
    for (const [productId, period, sub] of [["1m3", "2027-04", false], ["3m3", "2027-04", false], ["2m3", "2027-06", false], ["2m3", "", true]] as const) {
      const r = await createOrder(deps, input({ productId, deliveryPeriod: period, purchase: sub ? "subscription" : "one-off", termsAck: "on" }), "https://x.test");
      assert.ok(r.ok);
    }
    for (const s of gw.sessions.values()) await handleStripeEvent(deps, event(`evt_${s.id}`, "checkout.session.completed", sessionObject(gw.pay(s.id))));
    const f = await monthlyForecast(sql);
    assert.deepEqual(f.map((m) => m.totalM3), [6, 2, 4, 2, 2]);
  });
});

/* ------------------------------------------------------- Stripe gateway */

describe("stripe gateway", () => {
  const secret = "whsec_test_secret";
  const stripe = new Stripe("sk_test_123", process.env.STRIPE_MOCK_PORT ? { host: "localhost", port: Number(process.env.STRIPE_MOCK_PORT), protocol: "http" } : {});
  const gw = new StripeGateway(stripe, secret);

  test("webhook signatures are verified", () => {
    const payload = JSON.stringify({ id: "evt_sig", type: "checkout.session.completed", data: { object: {} } });
    const header = stripe.webhooks.generateTestHeaderString({ payload, secret });
    assert.equal(gw.constructEvent(payload, header).id, "evt_sig");
    assert.throws(() => gw.constructEvent(payload.replace("evt_sig", "evt_forged"), header));
    assert.throws(() => gw.constructEvent(payload, stripe.webhooks.generateTestHeaderString({ payload, secret: "whsec_wrong" })));
  });

  test("creates a checkout session (stripe-mock)", { skip: !process.env.STRIPE_MOCK_PORT && "STRIPE_MOCK_PORT not set" }, async () => {
    const s = await gw.createCheckout({
      orderId: "00000000-0000-0000-0000-000000000001",
      ref: "GF-TEST01",
      kind: "one_off",
      email: "sam@example.com",
      description: "1 Cubic Metre of red gum",
      unitAmountCents: 24700,
      expiresAt: Math.floor(Date.now() / 1000) + 1800,
      successUrl: "https://x.test/ok",
      cancelUrl: "https://x.test/cancel",
    });
    assert.match(s.id, /^cs_/);
    assert.ok(s.url);
    const sub = await gw.createCheckout({
      orderId: "00000000-0000-0000-0000-000000000002",
      ref: "GF-TEST02",
      kind: "subscription",
      email: "sam@example.com",
      description: "1 Cubic Metre monthly",
      unitAmountCents: 26700,
      expiresAt: Math.floor(Date.now() / 1000) + 1800,
      successUrl: "https://x.test/ok",
      cancelUrl: "https://x.test/cancel",
      firstChargeAt: Date.parse(subscription.firstChargeAt) / 1000,
    });
    assert.match(sub.id, /^cs_/);
    await gw.refund("pi_123", "refund-test");
    await gw.scheduleSubscriptionEnd("sub_123", Date.parse(subscription.endsAt) / 1000);
  });
});
