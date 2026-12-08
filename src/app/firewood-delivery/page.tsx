import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
import { fill } from "@/components/Prose";
import { formatPrice, lowestPrice, serviceAreas } from "@/config/business";
import { towns } from "@/content/towns";

const description = `Red gum firewood delivery across Central Gippsland: ${towns.map((t) => t.suburb).join(", ")}. Red gum delivered weekly, fortnightly or monthly from ${formatPrice(lowestPrice)} a delivery, with free delivery from April 2027.`;

export const metadata: Metadata = {
  title: "Firewood Delivery Areas in Central Gippsland",
  description,
  alternates: { canonical: "/firewood-delivery" },
};

export default function DeliveryIndex() {
  return (
    <PageShell>
      <section className="section-y bg-cream">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Firewood delivery", href: "/firewood-delivery" }]} />
          <h1 className="mt-10 max-w-4xl text-headline font-extrabold text-balance [font-stretch:92%]">Firewood delivery across Central Gippsland.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Based in Cowwarr, we deliver premium seasoned red gum to the towns below. Plans start from {formatPrice(lowestPrice)} a delivery, weekly, fortnightly or monthly, with free delivery and guaranteed deliveries from April 2027. All prices AUD, including GST.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {towns.map((t) => (
              <li key={t.slug}>
                <Link href={`/firewood-delivery/${t.slug}`} className="group flex h-full flex-col rounded-2xl bg-white p-6 transition-shadow hover:shadow-lg">
                  <span className="text-sm text-stone tabular-nums">{serviceAreas.find((a) => a.suburb === t.suburb)?.postcode} · {t.council}</span>
                  <span className="mt-2 text-2xl font-bold tracking-tight">{t.suburb}</span>
                  <span className="mt-2 flex-1 text-ink">{fill(t.metaDescription)}</span>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-ember-deep">
                    Firewood delivery {t.suburb} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
