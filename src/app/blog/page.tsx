import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
import { articles } from "@/content/blog";
import { towns } from "@/content/towns";

export const metadata: Metadata = {
  title: "Firewood Guides and Advice",
  description: "Straight-talking firewood guides from Gippsland Firewood: loose cubic metres explained, how much wood you need, storage tips and weekly plans vs one-off loads.",
  alternates: { canonical: "/blog" },
};

const dateFmt = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Melbourne" });

export default function BlogIndex() {
  const sorted = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <PageShell>
      <section className="section-y bg-cream">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/blog" }]} />
          <h1 className="mt-10 max-w-4xl text-headline font-extrabold text-balance [font-stretch:92%]">Firewood guides. No waffle.</h1>
          <p className="mt-6 max-w-2xl text-lg text-stone">Practical advice on buying, storing and burning red gum in Gippsland.</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {sorted.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="group flex h-full flex-col rounded-2xl bg-white p-7 transition-shadow hover:shadow-lg">
                  <span className="text-sm text-stone"><time dateTime={a.published}>{dateFmt.format(new Date(a.published))}</time> · {a.readMinutes} min read</span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance">{a.title}</h2>
                  <p className="mt-3 flex-1 text-ink">{a.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-ember-deep">Read guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-20 text-2xl font-bold tracking-tight">Firewood delivery by town</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {towns.map((t) => (
              <li key={t.slug}><Link href={`/firewood-delivery/${t.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold hover:text-ember-deep">{t.suburb}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
