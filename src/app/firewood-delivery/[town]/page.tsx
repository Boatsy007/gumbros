import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ProseBlock, RichText, fill } from "@/components/Prose";
import { business, formatPrice, gumClub, products, serviceAreas } from "@/config/business";
import { orderHref, siteUrl } from "@/config/site";
import { townBySlug, towns } from "@/content/towns";

export const dynamicParams = false;
export const generateStaticParams = () => towns.map((t) => ({ town: t.slug }));

type Props = { params: Promise<{ town: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = townBySlug((await params).town);
  if (!t) return {};
  const title = `Red Gum Firewood Delivery ${t.suburb}`;
  const description = fill(t.metaDescription);
  return {
    title,
    description,
    alternates: { canonical: `/firewood-delivery/${t.slug}` },
    openGraph: { title: `${title} | ${business.name}`, description, url: `/firewood-delivery/${t.slug}` },
  };
}

export default async function TownPage({ params }: Props) {
  const t = townBySlug((await params).town);
  if (!t) notFound();
  const area = serviceAreas.find((a) => a.suburb === t.suburb);
  const plan = products.find((p) => p.id === t.suggestedPlan.productId) ?? products[1]!;
  const bookHref = orderHref(plan.id);
  const nearby = t.nearby.map(townBySlug).filter((n) => n !== undefined);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Firewood delivery in ${t.suburb}`,
          serviceType: "Firewood delivery",
          provider: { "@type": "LocalBusiness", name: business.name, url: siteUrl },
          areaServed: { "@type": "Place", name: `${t.suburb} VIC ${area?.postcode ?? ""}`.trim() },
          offers: [
            ...products.map((p) => ({ "@type": "Offer", name: `${p.name} of red gum firewood`, price: p.price, priceCurrency: "AUD", description: "One-off order, including GST and free delivery" })),
          ],
        }}
      />
      <article>
        <header className="bg-charcoal py-14 text-cream sm:py-20">
          <div className="container-x">
            <div className="[&_a:hover]:text-white [&_nav]:text-cream/60 [&_span[aria-current]]:text-cream">
              <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Firewood delivery", href: "/firewood-delivery" }, { name: t.suburb, href: `/firewood-delivery/${t.slug}` }]} />
            </div>
            <p className="eyebrow mt-10 inline-flex items-center gap-2 text-gum-light">
              <MapPin className="size-4" aria-hidden /> {t.suburb} {area?.postcode} · {t.council}
            </p>
            <h1 className="mt-4 max-w-4xl text-headline font-extrabold text-balance [font-stretch:92%]">{t.headline}</h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-cream/80">
              {t.intro.map((p) => <p key={p}><RichText>{p}</RichText></p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={bookHref} className="btn-primary">Order delivery to {t.suburb}</Link>
              <Link href="/#pricing" className="btn border border-cream/25 text-cream hover:bg-cream/10">See all prices</Link>
            </div>
          </div>
        </header>

        <section aria-labelledby="prices" className="section-y bg-cream">
          <div className="container-x">
            <h2 id="prices" className="text-3xl font-extrabold tracking-tight sm:text-4xl">What we offer in {t.suburb}</h2>
            <p className="mt-3 max-w-2xl text-lg text-stone">Premium seasoned red gum by the cubic metre, with free delivery to {t.suburb} and the same prices across our whole delivery area. All prices AUD, including GST.</p>
            <div className="mt-10">
              <div className="rounded-2xl bg-charcoal p-7 text-cream sm:p-10">
                <p className="eyebrow text-gum-light">A good fit in {t.suburb}: {plan.name}</p>
                <p className="mt-4 text-5xl font-extrabold tracking-tight tabular-nums">
                  {formatPrice(plan.price)}<span className="text-xl font-semibold text-cream/60"> one-off</span>
                </p>
                <p className="mt-1 text-cream/70">{plan.m3} m³ of red gum, delivered free. {t.suggestedPlan.why}</p>
                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {products.map((p) => (
                    <li key={p.id} className="flex flex-wrap justify-between gap-x-4 border-b border-cream/12 py-2 tabular-nums">
                      <span>{p.name}</span>
                      <span><span className="font-semibold">{formatPrice(p.price)}</span> <span className="text-cream/55">or {formatPrice(p.subscriptionPrice)}/month</span></span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2 text-sm text-cream/70"><Check className="size-4 text-gum-light" aria-hidden /> Free delivery on every order. Monthly prices are for the five-month winter subscription (April to August 2027).</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="container-x grid gap-14 lg:grid-cols-12">
            <div className="prose-gb lg:col-span-7">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.local.heading}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink">
                {t.local.body.map((b) => <ProseBlock key={b} block={b} />)}
              </div>
              <h2 className="mt-14 text-2xl font-bold tracking-tight">{t.tip.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink"><RichText>{t.tip.body}</RichText></p>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-2xl bg-sand p-7">
                <h2 className="text-xl font-bold">{gumClub.name}</h2>
                <ul className="mt-4 space-y-3 text-ink">
                  {gumClub.benefits.map((b) => (
                    <li key={b} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-gum" aria-hidden />{b}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-stone">Free to join. <Link href={gumClub.joinPath} className="underline underline-offset-2">Join free</Link></p>
              </div>
              {nearby.length > 0 && (
                <div className="mt-8">
                  <h2 className="eyebrow text-stone">We also deliver near {t.suburb}</h2>
                  <ul className="mt-4 border-t border-charcoal/12">
                    {nearby.map((n) => (
                      <li key={n.slug}>
                        <Link href={`/firewood-delivery/${n.slug}`} className="flex items-center justify-between border-b border-charcoal/12 py-3 font-semibold hover:text-ember">
                          Firewood delivery {n.suburb} <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section className="bg-charcoal py-16 text-center text-cream">
          <div className="container-x">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Cold house in {t.suburb}? We&rsquo;ve got wood.</h2>
            <Link href={bookHref} className="btn-primary mt-8">Order Your Firewood</Link>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
