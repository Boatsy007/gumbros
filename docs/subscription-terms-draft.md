# Winter 2027 subscription: payment and cancellation terms (DRAFT, needs owner approval)

**Status: draft. Not binding and not published as terms.** Subscription checkout runs only with Stripe *test* keys until
`features.subscriptionTermsApproved` is set to `true` in `src/config/business.ts`. Please review each point, mark it
approve or change, and have the final wording checked against the Australian Consumer Law before going live.

## What is already decided (from the brief)
- Five monthly deliveries: April, May, June, July and August 2027.
- $30 off every delivery vs the one-off price: 1 m³ $267, 2 m³ $517, 3 m³ $747 a month.
- Season totals: $1,335 / $2,585 / $3,735 (each saves $150 vs one-off).
- Free delivery on every delivery. Early bird discounts don't combine with subscriptions.
- It does not roll over to another winter without the customer's consent.

## Proposed payment schedule (as built, in test mode)
| # | Proposal | Your decision |
|---|---|---|
| P1 | Card details collected at sign-up via Stripe Checkout. **Nothing charged at sign-up.** | |
| P2 | First charge on **1 April 2027**, then the same day each month: 5 charges in total. | |
| P3 | The Stripe subscription is set to end automatically after the 5th charge (cancel date 2 August 2027), so a 6th charge can't happen. | |
| P4 | Sign-ups close **29 March 2027**, so every subscriber gets all five deliveries. | |
| P5 | If a monthly charge fails, Stripe retries automatically (default retry schedule) and the order is flagged "payment issue" in admin. We deliver only once that month is paid. | |

Alternatives to consider: charge the first month at sign-up; or charge the full season up front ($150 saving kept).

## Proposed cancellation terms (NOT published, needs decision)
| # | Question | Suggested starting point | Your decision |
|---|---|---|---|
| C1 | Can customers cancel before 1 April 2027? | Yes, free, nothing has been charged. | |
| C2 | Cancelling mid-season | Cancel any time with at least 7 days' notice before the next charge; no further charges; deliveries already paid are delivered or refunded. | |
| C3 | Does the $30/delivery discount get clawed back on early cancellation? | Suggest no clawback (simplest, customer-friendly). | |
| C4 | How customers cancel | Email or phone for now (no customer account yet). Admin cancels in /admin, which stops all future Stripe charges immediately. | |
| C5 | Missed or rescheduled deliveries (access, weather) | | |
| C6 | Refunds for paid one-off orders (incl. early bird) | Needed for the early bird too: customers pay now for winter delivery. | |

Australian Consumer Law note: consumer guarantees (e.g. remedies if wood isn't as described or isn't delivered) can't be excluded by these terms.

## Other decisions needed
- Does a refund or cancellation of an early bird order release its place back to the 100? **Built as: yes**, refunded orders stop counting, so the counter always shows places genuinely available.
