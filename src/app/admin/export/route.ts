import { isAdmin } from "@/lib/server/admin-auth";
import { getDb } from "@/lib/server/db";
import type { OrderRow } from "@/lib/server/orders";

export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  let s = v instanceof Date ? v.toISOString() : String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

/** All orders as CSV, for spreadsheets and delivery planning. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Not found", { status: 404 });
  const sql = await getDb();
  if (!sql) return new Response("Database not configured", { status: 503 });
  const rows = await sql<OrderRow[]>`select * from orders order by created_at`;
  const cols = ["ref", "created_at", "kind", "status", "product_id", "m3", "early_bird", "unit_amount_cents", "deliveries", "total_cents", "delivery_period",
    "name", "email", "phone", "address", "suburb", "postcode", "access_notes", "paid_at", "refunded_at", "cancelled_at", "subscription_invoices_paid",
    "payment_issue", "stripe_payment_intent", "stripe_subscription_id"] as const;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="gippsland-firewood-orders-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
