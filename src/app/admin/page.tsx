import Link from "next/link";
import { formatPrice, products } from "@/config/business";
import { periodLabel } from "@/lib/pricing";
import { requireAdmin } from "@/lib/server/admin-auth";
import { stripeMode } from "@/lib/server/config";
import { getDb } from "@/lib/server/db";
import { earlyBirdStatus, monthlyForecast, type OrderRow } from "@/lib/server/orders";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

const statuses = ["pending", "paid", "active", "expired", "failed", "cancelled", "refunded", "completed"] as const;

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireAdmin();
  const sql = await getDb();
  if (!sql) return <p className="p-10">Database not configured.</p>;
  const sp = await searchParams;
  const kind = sp.kind === "one_off" || sp.kind === "subscription" ? sp.kind : null;
  const status = statuses.find((s) => s === sp.status) ?? null;
  const eb = sp.eb === "1";
  const q = (sp.q ?? "").trim().slice(0, 100);

  const [ebStatus, forecast, totals, orders] = await Promise.all([
    earlyBirdStatus(sql),
    monthlyForecast(sql),
    sql<{ kind: string; status: string; orders: number; m3: number; cents: number }[]>`
      select kind, status, count(*)::int as orders, sum(m3 * deliveries)::int as m3, sum(total_cents)::bigint::int as cents from orders group by kind, status`,
    sql<OrderRow[]>`
      select * from orders
      where (${kind}::text is null or kind = ${kind})
        and (${status}::text is null or status = ${status})
        and (${eb} = false or early_bird)
        and (${q} = '' or ref ilike ${"%" + q + "%"} or name ilike ${"%" + q + "%"} or email ilike ${"%" + q + "%"} or suburb ilike ${"%" + q + "%"})
      order by created_at desc limit 500`,
  ]);

  const sum = (k: string, s: string[]) => totals.filter((t) => t.kind === k && s.includes(t.status)).reduce((a, t) => ({ orders: a.orders + t.orders, m3: a.m3 + t.m3, cents: a.cents + t.cents }), { orders: 0, m3: 0, cents: 0 });
  const oneOff = sum("one_off", ["paid"]);
  const subs = sum("subscription", ["active", "completed"]);
  const qs = (o: Record<string, string | null>) => "?" + new URLSearchParams(Object.entries({ kind, status, eb: eb ? "1" : null, q: q || null, ...o }).filter(([, v]) => v) as [string, string][]).toString();

  return (
    <main className="container-x py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Orders</h1>
        <div className="flex items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${stripeMode === "live" ? "bg-red-600 text-white" : "bg-amber-200 text-amber-950"}`}>Stripe: {stripeMode} mode</span>
          <a href="/admin/export" className="btn-outline min-h-10 px-4 text-sm">Export CSV</a>
          <form action={logout}><button className="text-sm underline">Sign out</button></form>
        </div>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm text-stone">Early bird remaining</p>
          <p className="text-3xl font-extrabold tabular-nums">{ebStatus.remaining} / {ebStatus.cap}</p>
          <p className="text-sm text-stone">{ebStatus.paid} paid · {ebStatus.held} in checkout</p>
        </div>
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm text-stone">Paid one-off orders</p>
          <p className="text-3xl font-extrabold tabular-nums">{oneOff.orders}</p>
          <p className="text-sm text-stone">{oneOff.m3} m³ · {formatPrice(oneOff.cents / 100)}</p>
        </div>
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm text-stone">Winter subscribers</p>
          <p className="text-3xl font-extrabold tabular-nums">{subs.orders}</p>
          <p className="text-sm text-stone">{subs.m3} m³ over the season · {formatPrice(subs.cents / 100)} contracted</p>
        </div>
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm text-stone">Total m³ to deliver</p>
          <p className="text-3xl font-extrabold tabular-nums">{forecast.reduce((a, m) => a + m.totalM3, 0)}</p>
          <p className="text-sm text-stone">Paid one-off + active subscriptions</p>
        </div>
      </section>

      <section className="mt-8 rounded-2xl bg-white p-5">
        <h2 className="text-xl font-bold">Firewood needed each month</h2>
        <table className="mt-4 w-full text-left tabular-nums">
          <thead className="text-sm text-stone">
            <tr><th className="py-2">Month</th><th>One-off orders</th><th>One-off m³</th><th>Subscribers</th><th>Subscription m³</th><th>Total m³</th></tr>
          </thead>
          <tbody>
            {forecast.map((m) => (
              <tr key={m.month} className="border-t border-charcoal/10">
                <td className="py-2 font-semibold">{m.label}</td><td>{m.oneOffOrders}</td><td>{m.oneOffM3}</td><td>{m.subscribers}</td><td>{m.subscriptionM3}</td><td className="font-bold">{m.totalM3}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <form className="flex flex-wrap items-end gap-3 text-sm">
          <label>Type<br />
            <select name="kind" defaultValue={kind ?? ""} className="min-h-10 rounded-lg border border-charcoal/15 bg-white px-2">
              <option value="">All</option><option value="one_off">One-off</option><option value="subscription">Subscription</option>
            </select>
          </label>
          <label>Status<br />
            <select name="status" defaultValue={status ?? ""} className="min-h-10 rounded-lg border border-charcoal/15 bg-white px-2">
              <option value="">All</option>{statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="flex min-h-10 items-center gap-2"><input type="checkbox" name="eb" value="1" defaultChecked={eb} /> Early bird only</label>
          <label>Search<br /><input name="q" defaultValue={q} placeholder="Ref, name, email, suburb" className="min-h-10 rounded-lg border border-charcoal/15 bg-white px-2" /></label>
          <button className="btn-dark min-h-10 px-4">Filter</button>
          <Link href="/admin" className="underline">Clear</Link>
        </form>

        <div className="mt-4 overflow-x-auto rounded-2xl bg-white">
          <table className="w-full min-w-[60rem] text-left text-sm tabular-nums">
            <thead className="text-stone">
              <tr><th className="p-3">Ref</th><th>Created</th><th>Customer</th><th>Suburb</th><th>Order</th><th>Delivery</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-charcoal/10">
                  <td className="p-3 font-semibold"><Link href={`/admin/orders/${o.id}`} className="underline">{o.ref}</Link></td>
                  <td>{o.created_at.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", dateStyle: "short", timeStyle: "short" })}</td>
                  <td>{o.name}<br /><span className="text-stone">{o.phone}</span></td>
                  <td>{o.suburb}</td>
                  <td>{products.find((p) => p.id === o.product_id)?.name}{o.kind === "subscription" ? " monthly" : ""}{o.early_bird ? " · EB" : ""}</td>
                  <td>{o.kind === "subscription" ? `Apr–Aug (${o.subscription_invoices_paid}/5 paid)` : periodLabel(o.delivery_period ?? "")}</td>
                  <td>{formatPrice(o.total_cents / 100)}</td>
                  <td><span className={`rounded-full px-2 py-0.5 font-semibold ${o.status === "paid" || o.status === "active" ? "bg-green-100 text-green-900" : o.status === "pending" ? "bg-amber-100 text-amber-900" : "bg-sand"}`}>{o.status}</span>{o.payment_issue && <span className="ml-1 text-red-700">payment issue</span>}</td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan={8} className="p-6 text-center text-stone">No orders match. <Link href={qs({})} className="underline">Refresh</Link></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
