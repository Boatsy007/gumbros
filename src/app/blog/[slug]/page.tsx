import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ComparisonSources, ComparisonTable } from "@/components/ComparisonTable";
import { ProseBlock } from "@/components/Prose";
import { business } from "@/config/business";
import { routes, siteUrl } from "@/config/site";
import { articleBySlug, articles } from "@/content/blog";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description, url: `/blog/${a.slug}`, publishedTime: a.published, modifiedTime: a.updated ?? a.published },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Melbourne" });

export default async function ArticlePage({ params }: Props) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const others = articles.filter((o) => o.slug !== a.slug).slice(0, 3);
  const block = (b: string | string[], i: number) => {
    const m = typeof b === "string" ? b.match(/^\{\{comparison(?::([\w-]+))?\}\}$/) : null;
    if (m) return <div key={i} className="not-prose py-2"><ComparisonTable only={m[1] ? [m[1]] : undefined} /></div>;
    return <ProseBlock key={i} block={b} />;
  };
  const compared = a.sections.flatMap((s) => s.body).flatMap((b) => (typeof b === "string" ? [...b.matchAll(/\{\{comparison(?::([\w-]+))?\}\}/g)] : []));
  const sourceSlugs = compared.length ? (compared.some((m) => !m[1]) ? undefined : compared.map((m) => m[1]!)) : null;

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.published,
          dateModified: a.updated ?? a.published,
          mainEntityOfPage: `${siteUrl}/blog/${a.slug}`,
          author: { "@type": "Organization", name: business.name, url: siteUrl },
          publisher: { "@type": "Organization", name: business.name, logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo-gippsland.png` } },
          image: `${siteUrl}/opengraph-image`,
        }}
      />
      <article className="section-y bg-cream">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/blog" }, { name: a.title, href: `/blog/${a.slug}` }]} />
            <h1 className="mt-10 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{a.title}</h1>
            <p className="mt-4 text-stone">
              <time dateTime={a.published}>{dateFmt.format(new Date(a.published))}</time>
              {a.updated && a.updated !== a.published && <> · Updated <time dateTime={a.updated}>{dateFmt.format(new Date(a.updated))}</time></>} · {a.readMinutes} min read · {business.name}
            </p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink">
              {a.intro.map(block)}
              {a.sections.map((s) => (
                <section key={s.heading} className="space-y-5 pt-6">
                  <h2 className="text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">{s.heading}</h2>
                  {s.body.map(block)}
                </section>
              ))}
            </div>
            {sourceSlugs !== null && (
              <aside className="mt-12 border-t border-charcoal/12 pt-6">
                <h2 className="text-sm font-semibold text-charcoal">Sources, checked {dateFmt.format(new Date(a.updated ?? a.published))}</h2>
                <ComparisonSources only={sourceSlugs} />
              </aside>
            )}
            <div className="mt-14 rounded-2xl bg-charcoal p-8 text-cream">
              <p className="text-2xl font-bold tracking-tight">Ready when you are.</p>
              <p className="mt-2 text-cream/70">Premium red gum, delivered across Central Gippsland. Free delivery, and you see the full price before you pay.</p>
              <Link href={routes.order} className="btn-primary mt-6">Order Your Firewood</Link>
            </div>
            {others.length > 0 && (
              <nav aria-label="More guides" className="mt-14">
                <h2 className="eyebrow text-stone">More guides</h2>
                <ul className="mt-4 border-t border-charcoal/12">
                  {others.map((o) => (
                    <li key={o.slug}><Link href={`/blog/${o.slug}`} className="block border-b border-charcoal/12 py-4 text-lg font-semibold hover:text-ember-deep">{o.title}</Link></li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </article>
    </PageShell>
  );
}
