import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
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
    openGraph: { type: "article", title: a.title, description: a.description, url: `/blog/${a.slug}`, publishedTime: a.published },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Melbourne" });

export default async function ArticlePage({ params }: Props) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const others = articles.filter((o) => o.slug !== a.slug).slice(0, 3);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.published,
          dateModified: a.published,
          mainEntityOfPage: `${siteUrl}/blog/${a.slug}`,
          author: { "@type": "Organization", name: business.name, url: siteUrl },
          publisher: { "@type": "Organization", name: business.name, logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo.png` } },
          image: `${siteUrl}/opengraph-image`,
        }}
      />
      <article className="section-y bg-cream">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/blog" }, { name: a.title, href: `/blog/${a.slug}` }]} />
            <h1 className="mt-10 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{a.title}</h1>
            <p className="mt-4 text-stone">
              <time dateTime={a.published}>{dateFmt.format(new Date(a.published))}</time> · {a.readMinutes} min read · {business.name}
            </p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink">
              {a.intro.map((b, i) => <ProseBlock key={i} block={b} />)}
              {a.sections.map((s) => (
                <section key={s.heading} className="space-y-5 pt-6">
                  <h2 className="text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">{s.heading}</h2>
                  {s.body.map((b, i) => <ProseBlock key={i} block={b} />)}
                </section>
              ))}
            </div>
            <div className="mt-14 rounded-2xl bg-charcoal p-8 text-cream">
              <p className="text-2xl font-bold tracking-tight">Ready when you are.</p>
              <p className="mt-2 text-cream/70">Premium red gum, delivered across Central Gippsland. See your price before you confirm.</p>
              <Link href={routes.book} className="btn-primary mt-6">Book now</Link>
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
