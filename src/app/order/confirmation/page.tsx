import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { formatPrice, products, subscription } from "@/config/business";
import { gstOf, periodLabel } from "@/lib/pricing";
import { getDeps } from "@/lib/server/deps";
import { reconcileSession } from "@/lib/server/orders";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const deps = await getDeps();
  // Checks Stripe directly, so the confirmation is right even if the webhook hasn't arrived yet.
  const order = deps && session_id?.startsWith("cs_") ? await reconcileSession(deps, session_id).catch(() => null) : null;
  const done = order && (order.status === "paid" || order.status === "active");
  const product = products.find((p) => p.id === order?.product_id);
  const total = (order?.total_cents ?? 0) / 100;

  return (
    <PageShell>
      <section className="section-y bg-cream">
        <div className="container-x max-w-2xl">
          {done ? (
            <>
              <CheckCircle2 className="size-14 text-gum" aria-hidden />
              <h1 className="mt-6 text-headline font-extrabold [font-stretch:92%]">Winter: sorted.</h1>
              <p className="mt-4 text-lg text-stone">
                Thanks {order.name}. Your order reference is <strong className="text-ink">{order.ref}</strong>. We&rsquo;ve emailed a confirmation to {order.email}.
              </p>
              <dl className="mt-8 space-y-3 rounded-2xl bg-white p-6 tabular-nums">
                <div className="flex justify-between gap-4"><dt className="text-stone">Firewood</dt><dd className="text-right font-semibold">{product?.name} of red gum</dd></div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone">Delivery</dt>
                  <dd className="text-right font-semibold">{order.kind === "subscription" ? `Monthly, ${subscription.firstMonth} to ${subscription.lastMonth}` : periodLabel(order.delivery_period ?? "")}</dd>
                </div>
                <div className="flex justify-between gap-4"><dt className="text-stone">Address</dt><dd className="text-right font-semibold">{order.address}, {order.suburb} {order.postcode}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-stone">Delivery fee</dt><dd className="font-semibold">Free</dd></div>
                <div className="flex justify-between gap-4 border-t border-charcoal/10 pt-3">
                  <dt className="text-stone">{order.kind === "subscription" ? "Season total" : "Paid"}</dt>
                  <dd className="text-right font-bold">{formatPrice(total)} <span className="block text-sm font-normal text-stone">incl. {formatPrice(gstOf(total))} GST</span></dd>
                </div>
              </dl>
              <p className="mt-6 text-stone">
                {order.kind === "subscription"
                  ? `Nothing has been charged yet. Your first monthly payment of ${formatPrice(order.unit_amount_cents / 100)} is taken on 1 April 2027. We'll contact you to arrange each delivery.`
                  : "We'll contact you to arrange a delivery time within your chosen month."}
              </p>
            </>
          ) : (
            <>
              <Clock className="size-14 text-ember" aria-hidden />
              <h1 className="mt-6 text-headline font-extrabold [font-stretch:92%]">We&rsquo;re confirming your payment.</h1>
              <p className="mt-4 text-lg text-stone">
                This usually takes a few seconds. Refresh this page in a moment. If your payment went through, you&rsquo;ll also get a confirmation email.
              </p>
            </>
          )}
          <Link href="/" className="btn-primary mt-10">Back to home</Link>
        </div>
      </section>
    </PageShell>
  );
}
