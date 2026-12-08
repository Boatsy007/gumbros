import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/LegalDocument";
import { SimplePage } from "@/components/SimplePage";
import { features } from "@/config/business";
import { drawTerms } from "@/content/legal/draw-terms";
import { privacyPolicy } from "@/content/legal/privacy";
import type { LegalDoc } from "@/content/legal/types";

const written: Partial<Record<string, { doc: LegalDoc; approved: boolean }>> = {
  privacy: { doc: privacyPolicy, approved: features.legalPagesApproved },
  "giveaway-terms": { doc: drawTerms, approved: features.giveawayTermsApproved },
};

const docs = {
  privacy: "Privacy policy",
  terms: "Terms and conditions",
  "membership-terms": "Gum Club membership terms",
  "giveaway-terms": "Monthly winter draw terms",
} as const;
type Slug = keyof typeof docs;

const isSlug = (s: string): s is Slug => s in docs;

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(docs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: isSlug(slug) ? docs[slug] : "Legal",
    robots: { index: false, follow: false },
    alternates: { canonical: `/legal/${slug}` },
  };
}

/** Written documents render in full; the rest show a placeholder until supplied. */
export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const entry = written[slug];
  if (entry) {
    return (
      <SimplePage eyebrow="Legal" title={entry.doc.title}>
        <LegalDocument doc={entry.doc} draft={!entry.approved} />
      </SimplePage>
    );
  }
  return (
    <SimplePage eyebrow="Legal" title={docs[slug]}>
      <p>This document is being finalised and will be published here before launch.</p>
      <div className="pt-4">
        <Link href="/" className="btn-dark">Back to home</Link>
      </div>
    </SimplePage>
  );
}
