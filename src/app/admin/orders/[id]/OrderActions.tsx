"use client";

import { useActionState } from "react";
import { cancelSubscriptionAction, reconcileAction, refundAction, type ActionResult } from "../../actions";

function Msg({ s }: { s: ActionResult }) {
  return s.message ? <p role="status" className={`mt-2 text-sm font-semibold ${s.ok ? "text-green-800" : "text-red-700"}`}>{s.message}</p> : null;
}

export function OrderActions({ order }: { order: { id: string; kind: string; status: string; sessionId: string | null } }) {
  const [refund, refundAct, r1] = useActionState(refundAction, {});
  const [cancel, cancelAct, r2] = useActionState(cancelSubscriptionAction, {});
  const [recon, reconAct, r3] = useActionState(reconcileAction, {});
  return (
    <div className="mt-8 space-y-6">
      {order.sessionId && (
        <form action={reconAct} className="rounded-2xl bg-white p-5">
          <input type="hidden" name="sessionId" value={order.sessionId} />
          <p className="font-bold">Re-check with Stripe</p>
          <p className="text-sm text-stone">Pulls the latest payment status from Stripe if a webhook was missed.</p>
          <button disabled={r3} className="btn-outline mt-3 min-h-10 px-4 text-sm">Re-check</button>
          <Msg s={recon} />
        </form>
      )}
      {order.kind === "one_off" && order.status === "paid" && (
        <form action={refundAct} className="rounded-2xl border-2 border-red-200 bg-white p-5">
          <input type="hidden" name="orderId" value={order.id} />
          <p className="font-bold">Refund in full</p>
          <p className="text-sm text-stone">Refunds the full amount to the customer&rsquo;s card through Stripe. An early bird place is released.</p>
          <input name="confirm" placeholder="Type REFUND" className="mt-3 min-h-10 rounded-lg border border-charcoal/15 px-3" />
          <button disabled={r1} className="ml-2 min-h-10 rounded-full bg-red-700 px-4 text-sm font-bold text-white">Refund</button>
          <Msg s={refund} />
        </form>
      )}
      {order.kind === "subscription" && order.status === "active" && (
        <form action={cancelAct} className="rounded-2xl border-2 border-red-200 bg-white p-5">
          <input type="hidden" name="orderId" value={order.id} />
          <p className="font-bold">Cancel subscription</p>
          <p className="text-sm text-stone">Stops all future monthly charges immediately. Past payments are not refunded automatically.</p>
          <input name="confirm" placeholder="Type CANCEL" className="mt-3 min-h-10 rounded-lg border border-charcoal/15 px-3" />
          <button disabled={r2} className="ml-2 min-h-10 rounded-full bg-red-700 px-4 text-sm font-bold text-white">Cancel subscription</button>
          <Msg s={cancel} />
        </form>
      )}
    </div>
  );
}
