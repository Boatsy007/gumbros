import "server-only";
import { features } from "@/config/business";

/**
 * Server configuration, read from environment variables (Vercel → Settings → Environment Variables).
 * Nothing here is ever sent to the browser.
 */
export const env = {
  databaseUrl: process.env.DATABASE_URL,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  /** Must be exactly "true" before a live (sk_live_) Stripe key is accepted. Owner approval required. */
  allowLivePayments: process.env.ALLOW_LIVE_PAYMENTS === "true",
  /** Local testing against stripe-mock only. Ignored for live keys. */
  stripeApiHost: process.env.STRIPE_API_HOST,
  stripeApiPort: process.env.STRIPE_API_PORT,
  resendApiKey: process.env.RESEND_API_KEY,
  /** Where order notifications go (the business inbox). */
  ordersToEmail: process.env.BOOKING_TO_EMAIL,
  fromEmail: process.env.BOOKING_FROM_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
  adminSessionSecret: process.env.ADMIN_SESSION_SECRET,
};

export const stripeMode: "none" | "test" | "live" = env.stripeSecretKey?.startsWith("sk_live_")
  ? "live"
  : env.stripeSecretKey?.startsWith("sk_test_")
    ? "test"
    : "none";

/** Checkout is on only with a database, a webhook secret and a test key (or a live key with explicit approval). */
export const paymentsEnabled = Boolean(
  env.databaseUrl &&
    env.stripeWebhookSecret &&
    (stripeMode === "test" || (stripeMode === "live" && env.allowLivePayments)),
);

/** Subscription checkout additionally needs approved terms before it may run on live keys. */
export const subscriptionCheckoutEnabled =
  paymentsEnabled && (stripeMode === "test" || features.subscriptionTermsApproved);

export const emailEnabled = Boolean(env.resendApiKey && env.fromEmail);

export const adminEnabled = Boolean(env.databaseUrl && env.adminPassword && env.adminSessionSecret && env.adminSessionSecret.length >= 32);

/** Gum Club sign-ups are emailed to the business inbox. */
export const bookingEmail = { apiKey: env.resendApiKey, to: env.ordersToEmail, from: env.fromEmail };
export const bookingEnabled = Boolean(bookingEmail.apiKey && bookingEmail.to && bookingEmail.from);
