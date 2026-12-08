import "server-only";
import { business, products, subscription } from "@/config/business";
import { formatPrice } from "@/config/business";
import { gstOf, periodLabel } from "@/lib/pricing";
import { emailEnabled, env } from "./config";
import type { OrderRow } from "./orders";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function confirmationRows(o: OrderRow): [string, string][] {
  const product = products.find((p) => p.id === o.product_id);
  const per = o.unit_amount_cents / 100;
  const total = o.total_cents / 100;
  const sub = o.kind === "subscription";
  return [
    ["Order reference", o.ref],
    ["Firewood", `${product?.name ?? `${o.m3} m³`} of premium seasoned red gum`],
    ["Purchase", sub ? `${subscription.name}: one delivery a month, ${subscription.firstMonth} to ${subscription.lastMonth}` : o.early_bird ? "One-off delivery (early bird)" : "One-off delivery"],
    [sub ? "Price per delivery" : "Price", `${formatPrice(per)} incl. GST`],
    [sub ? "Season total (5 deliveries)" : "Total paid", `${formatPrice(total)} (includes ${formatPrice(gstOf(total))} GST)`],
    ["Delivery", "Free"],
    ["Delivery period", sub ? `Monthly, ${subscription.firstMonth} to ${subscription.lastMonth}` : periodLabel(o.delivery_period ?? "")],
    ["Delivery address", `${o.address}, ${o.suburb} VIC ${o.postcode}`],
    ["Access instructions", o.access_notes || "None given"],
    ["Name", o.name],
    ["Phone", o.phone],
    ["Email", o.email],
  ];
}

async function send(to: string, subject: string, rows: [string, string][], intro: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.fromEmail,
      to,
      reply_to: env.ordersToEmail,
      subject,
      text: `${intro}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`,
      html: `<p>${esc(intro)}</p><table>${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
    }),
  });
  return res.ok;
}

/** Customer confirmation plus a copy to the business inbox. */
export async function sendOrderConfirmation(o: OrderRow): Promise<boolean> {
  if (!emailEnabled) return false;
  const rows = confirmationRows(o);
  const intro =
    o.kind === "subscription"
      ? `Thanks ${o.name}. Your ${subscription.season} firewood subscription is set up. Your card is saved securely with Stripe and nothing has been charged yet. We'll be in touch before your first delivery.`
      : `Thanks ${o.name}. Your payment has been received and your firewood is booked for delivery in ${periodLabel(o.delivery_period ?? "")}. We'll be in touch before your delivery.`;
  const ok = await send(o.email, `Your ${business.name} order ${o.ref}`, rows, intro);
  if (env.ordersToEmail) await send(env.ordersToEmail, `New order ${o.ref} (${o.kind === "subscription" ? "subscription" : "one-off"})`, rows, "New order received.").catch(() => false);
  return ok;
}
