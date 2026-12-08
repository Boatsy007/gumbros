# Ordering, payments and admin: setup

Ordering stays switched off ("Online ordering opens soon") until all required variables are set.
Live card payments additionally need `ALLOW_LIVE_PAYMENTS=true`, which must only be set with the owner's approval.

## Environment variables (Vercel → Settings → Environment Variables)
| Variable | Required | Notes |
|---|---|---|
| `DATABASE_URL` | yes | Postgres connection string (e.g. Neon via the Vercel Marketplace). Tables are created automatically on first use. Use the pooled URL. |
| `STRIPE_SECRET_KEY` | yes | Start with a **test** key (`sk_test_…`). A live key is ignored unless `ALLOW_LIVE_PAYMENTS=true`. |
| `STRIPE_WEBHOOK_SECRET` | yes | From the webhook endpoint below (`whsec_…`). |
| `ALLOW_LIVE_PAYMENTS` | no | Leave unset until launch is approved. |
| `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`, `BOOKING_TO_EMAIL` | for emails | Customer confirmations and order notifications to the business. |
| `ADMIN_PASSWORD` | for admin | Long, unique password for /admin. |
| `ADMIN_SESSION_SECRET` | for admin | Random string, 32+ characters (`openssl rand -base64 48`). |

Use separate test values for Preview and only set live values on Production once approved.

## Stripe
1. Dashboard → Developers → Webhooks → Add endpoint: `https://<your-domain>/api/stripe/webhook`.
2. Events: `checkout.session.completed`, `checkout.session.expired`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `charge.refunded`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`.
3. Settings → Payment methods: card (plus Apple Pay / Google Pay) recommended. Bank debits work but hold an early bird
   place for up to 10 days while they clear.
4. Test with card `4242 4242 4242 4242`; local webhooks: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

## How it works
- Prices, early bird eligibility and amounts are computed on the server (`src/lib/pricing.ts`, `src/lib/server/orders.ts`).
- Early bird: checkout runs in a database transaction that locks the promotion row, so concurrent orders can never exceed 100.
  Unpaid checkouts hold a place for 35 minutes (Stripe sessions last 30), and abandoned, expired, failed or refunded orders release it.
- Webhooks are signature-verified, and each event is recorded in the same transaction as the order change, so duplicates are ignored and failures retry.
- The confirmation page also checks Stripe directly, so orders reconcile even if a webhook is late. Admin has a "Re-check with Stripe" button.
- Card details are entered on Stripe's hosted checkout and never touch this site.

## Tests
`TEST_DATABASE_URL=postgres://… STRIPE_MOCK_PORT=12111 npm test` (stripe-mock optional).
