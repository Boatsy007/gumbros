import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SimplePage } from "@/components/SimplePage";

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

/** Placeholder until approved legal documents are supplied. */
export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  return (
    <SimplePage eyebrow="Legal" title={docs[slug]}>
      <p>This document is being finalised and will be published here before launch.</p>
      <div className="pt-4">
        <Link href="/" className="btn-dark">Back to home</Link>
      </div>
    </SimplePage>
  );
}
