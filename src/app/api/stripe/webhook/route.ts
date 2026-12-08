import { getDeps } from "@/lib/server/deps";
import { handleStripeEvent } from "@/lib/server/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Stripe webhook. Signature-verified against the raw body; each event is applied exactly once. */
export async function POST(req: Request) {
  const deps = await getDeps();
  if (!deps) return new Response("Payments are not configured", { status: 503 });

  const signature = req.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  const raw = await req.text();
  let event;
  try {
    event = deps.gateway.constructEvent(raw, signature);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    const result = await handleStripeEvent(deps, event);
    return Response.json({ received: true, result });
  } catch (e) {
    console.error("Webhook processing failed", event.id, e);
    // 500 makes Stripe retry; nothing was recorded because the transaction rolled back.
    return new Response("Processing failed", { status: 500 });
  }
}
