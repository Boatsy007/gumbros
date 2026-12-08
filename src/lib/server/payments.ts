import "server-only";
import Stripe from "stripe";
import { env, stripeMode } from "./config";

export type CheckoutRequest = {
  orderId: string;
  ref: string;
  kind: "one_off" | "subscription";
  email: string;
  description: string;
  unitAmountCents: number;
  /** Unix seconds. Stripe allows 30 minutes to 24 hours. */
  expiresAt: number;
  successUrl: string;
  cancelUrl: string;
  /** Subscriptions only: first charge date (unix seconds). */
  firstChargeAt?: number;
};

export type SessionState = {
  id: string;
  mode: Stripe.Checkout.Session["mode"] | string;
  status: Stripe.Checkout.Session["status"] | string | null;
  paymentStatus: Stripe.Checkout.Session["payment_status"] | string;
  orderId: string | null;
  paymentIntent: string | null;
  customer: string | null;
  subscription: string | null;
};

/** Everything the order system needs from a payment provider. Swappable in tests. */
export interface PaymentGateway {
  createCheckout(req: CheckoutRequest): Promise<{ id: string; url: string }>;
  retrieveSession(id: string): Promise<SessionState>;
  expireSession(id: string): Promise<void>;
  refund(paymentIntent: string, idempotencyKey: string): Promise<void>;
  /** Ends a winter subscription after its final invoice, so it can never roll over. */
  scheduleSubscriptionEnd(subscriptionId: string, endsAt: number): Promise<void>;
  cancelSubscription(subscriptionId: string): Promise<void>;
  constructEvent(rawBody: string, signature: string): Stripe.Event;
}

const id = (v: string | { id: string } | null | undefined) => (typeof v === "string" ? v : (v?.id ?? null));

export function sessionState(s: Stripe.Checkout.Session): SessionState {
  return {
    id: s.id,
    mode: s.mode,
    status: s.status,
    paymentStatus: s.payment_status,
    orderId: s.metadata?.order_id ?? s.client_reference_id ?? null,
    paymentIntent: id(s.payment_intent),
    customer: id(s.customer),
    subscription: id(s.subscription),
  };
}

export class StripeGateway implements PaymentGateway {
  constructor(
    private stripe: Stripe,
    private webhookSecret: string,
  ) {}

  async createCheckout(r: CheckoutRequest) {
    const metadata = { order_id: r.orderId, ref: r.ref };
    const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = {
      quantity: 1,
      price_data: {
        currency: "aud",
        unit_amount: r.unitAmountCents,
        tax_behavior: "inclusive",
        product_data: { name: r.description },
        ...(r.kind === "subscription" ? { recurring: { interval: "month" as const } } : {}),
      },
    };
    const params: Stripe.Checkout.SessionCreateParams = {
        mode: r.kind === "subscription" ? "subscription" : "payment",
        line_items: [lineItem],
        customer_email: r.email,
        client_reference_id: r.orderId,
        metadata,
        expires_at: r.expiresAt,
        success_url: r.successUrl,
        cancel_url: r.cancelUrl,
        ...(r.kind === "subscription"
          ? { subscription_data: { metadata, ...(r.firstChargeAt ? { trial_end: r.firstChargeAt } : {}) } }
          : { payment_intent_data: { metadata, description: r.description } }),
    };
    const session = await this.stripe.checkout.sessions.create(params, { idempotencyKey: `checkout-${r.orderId}` });
    if (!session.url) throw new Error("Stripe did not return a checkout URL");
    return { id: session.id, url: session.url };
  }

  async retrieveSession(sessionId: string) {
    return sessionState(await this.stripe.checkout.sessions.retrieve(sessionId));
  }

  async expireSession(sessionId: string) {
    const s = await this.stripe.checkout.sessions.retrieve(sessionId);
    if (s.status === "open") await this.stripe.checkout.sessions.expire(sessionId);
  }

  async refund(paymentIntent: string, idempotencyKey: string) {
    await this.stripe.refunds.create({ payment_intent: paymentIntent }, { idempotencyKey });
  }

  async scheduleSubscriptionEnd(subscriptionId: string, endsAt: number) {
    await this.stripe.subscriptions.update(subscriptionId, { cancel_at: endsAt, proration_behavior: "none" });
  }

  async cancelSubscription(subscriptionId: string) {
    await this.stripe.subscriptions.cancel(subscriptionId);
  }

  constructEvent(rawBody: string, signature: string) {
    return this.stripe.webhooks.constructEvent(rawBody, signature, this.webhookSecret);
  }
}

let gateway: PaymentGateway | null = null;

export function getGateway(): PaymentGateway | null {
  if (stripeMode === "none" || !env.stripeSecretKey || !env.stripeWebhookSecret) return null;
  if (stripeMode === "live" && !env.allowLivePayments) return null;
  if (!gateway) {
    const mock = stripeMode === "test" && env.stripeApiHost;
    const stripe = new Stripe(env.stripeSecretKey, {
      maxNetworkRetries: 2,
      ...(mock ? { host: env.stripeApiHost, port: Number(env.stripeApiPort ?? 12111), protocol: "http" as const } : {}),
    });
    gateway = new StripeGateway(stripe, env.stripeWebhookSecret);
  }
  return gateway;
}
