import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, products } from "@/config/business";
import { gstOf, periodLabel } from "@/lib/pricing";
import { requireAdmin } from "@/lib/server/admin-auth";
import { getDb } from "@/lib/server/db";
import type { OrderRow } from "@/lib/server/orders";
import { OrderActions } from "./OrderActions";

export const dynamic = "force-dynamic";

const fmt = (d: Date | null) => (d ? d.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", dateStyle: "medium", timeStyle: "short" }) : "—");

export default async function AdminOrder({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const sql = await getDb();
  if (!sql || !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [o] = await sql<OrderRow[]>`select * from orders where id = ${id}`;
  if (!o) notFound();
  const total = o.total_cents / 100;
  const rows: [string, string][] = [
    ["Status", o.status + (o.payment_issue ? " (payment issue)" : "")],
    ["Type", o.kind === "subscription" ? "Monthly winter subscription (Apr–Aug 2027)" : o.early_bird ? "One-off, early bird" : "One-off"],
    ["Firewood", `${products.find((p) => p.id === o.product_id)?.name} (${o.m3} m³${o.kind === "subscription" ? " per month" : ""})`],
    ["Price", `${formatPrice(o.unit_amount_cents / 100)}${o.kind === "subscription" ? " per delivery" : ""}`],
    ["Total", `${formatPrice(total)} incl. ${formatPrice(gstOf(total))} GST`],
    ["Delivery period", o.kind === "subscription" ? `April–August 2027 (${o.subscription_invoices_paid} of 5 payments received)` : periodLabel(o.delivery_period ?? "")],
    ["Name", o.name],
    ["Phone", o.phone],
    ["Email", o.email],
    ["Address", `${o.address}, ${o.suburb} VIC ${o.postcode}`],
    ["Access instructions", o.access_notes || "—"],
    ["Created", fmt(o.created_at)],
    ["Paid / set up", fmt(o.paid_at)],
    ["Pay-now acknowledged", fmt((o as OrderRow & { early_bird_ack_at: Date | null }).early_bird_ack_at)],
    ["Subscription terms acknowledged", fmt((o as OrderRow & { terms_ack_at: Date | null }).terms_ack_at)],
    ["Refunded", fmt(o.refunded_at)],
    ["Cancelled", fmt(o.cancelled_at)],
    ["Confirmation email", fmt(o.confirmation_sent_at)],
    ["Stripe session", o.stripe_session_id ?? "—"],
    ["Stripe payment", o.stripe_payment_intent ?? "—"],
    ["Stripe subscription", o.stripe_subscription_id ?? "—"],
  ];
  return (
    <main className="container-x max-w-3xl py-10">
      <Link href="/admin" className="text-sm underline">← All orders</Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Order {o.ref}</h1>
      <dl className="mt-6 divide-y divide-charcoal/10 rounded-2xl bg-white px-5">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[12rem_1fr] gap-4 py-3 text-sm">
            <dt className="text-stone">{k}</dt>
            <dd className="font-medium break-words">{v}</dd>
          </div>
        ))}
      </dl>
      <OrderActions order={{ id: o.id, kind: o.kind, status: o.status, sessionId: o.stripe_session_id }} />
    </main>
  );
}
