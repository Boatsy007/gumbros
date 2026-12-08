import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/order/CheckoutFlow";
import { PageShell } from "@/components/PageShell";
import { earlyBird, season } from "@/config/business";
import { isProductId, isPurchase } from "@/lib/pricing";
import { paymentsEnabled, subscriptionCheckoutEnabled } from "@/lib/server/config";
import { getDb } from "@/lib/server/db";
import { earlyBirdStatus } from "@/lib/server/orders";

export const metadata: Metadata = {
  title: "Order Red Gum Firewood: One-Off or Monthly Winter Delivery",
  description: "Order premium seasoned red gum firewood by the cubic metre, with free delivery across Central Gippsland. One-off orders or a five-month winter subscription.",
  alternates: { canonical: "/order" },
};

export const dynamic = "force-dynamic";

export default async function OrderPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const product = isProductId(sp.product) ? sp.product : "2m3";
  const purchase = isPurchase(sp.purchase) ? sp.purchase : "one-off";

  // The server's view of the early bird decides the starting price; checkout re-checks it.
  const sql = await getDb().catch(() => null);
  const eb = sql ? await earlyBirdStatus(sql) : null;
  const ebOpen = earlyBird.enabled && (eb ? eb.open : true);

  return (
    <PageShell>
      <section className="section-y bg-cream">
        <div className="container-x">
          <p className="eyebrow text-gum">{season.name} firewood</p>
          <h1 className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">Order your firewood.</h1>
          <p className="mt-4 max-w-2xl text-lg text-stone">
            Premium seasoned red gum by the cubic metre. Free delivery, GST included, and you see the full price before you pay.
          </p>
          <div className="mt-10 sm:mt-12">
            <CheckoutFlow
              initialProduct={product}
              initialPurchase={purchase}
              earlyBirdOpen={ebOpen}
              earlyBirdRemaining={eb ? eb.remaining : null}
              enabled={paymentsEnabled}
              subscriptionsEnabled={subscriptionCheckoutEnabled}
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
