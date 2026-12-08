import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";
import { features } from "@/config/business";
import { resolveSelection } from "@/lib/selection";

export const metadata: Metadata = {
  title: "Order firewood",
  description: "Online firewood ordering from Gumbros is launching soon.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/order" },
};

const coming = [
  "Enter your address and confirm we deliver to you.",
  "Choose a one-off load or a weekly plan.",
  "See transparent pricing before you pay.",
  "Pick a delivery time and leave unloading instructions.",
  "Pay securely online, then track your order.",
];

/**
 * Order entry point. While `features.onlineOrdering` is false this page is an
 * honest holding page: it collects no personal information and takes no payment.
 */
export default async function OrderPage({ searchParams }: { searchParams: Promise<{ select?: string | string[] }> }) {
  const { select } = await searchParams;
  const selection = resolveSelection(Array.isArray(select) ? select[0] : select);

  // Future: when features.onlineOrdering is true, render the booking flow here.
  void features.onlineOrdering;

  return (
    <SimplePage eyebrow="Order firewood" title="Online ordering is almost ready.">
      <p>
        We&rsquo;re putting the finishing touches on online ordering. Orders and payments can&rsquo;t be made through
        this website just yet.
      </p>

      {selection && (
        <div className="border-y border-charcoal/12 py-6">
          <p className="eyebrow text-stone">You were looking at</p>
          <p className="mt-3 text-2xl font-bold tracking-tight">{selection.name}</p>
          <p className="mt-1 text-stone">{selection.detail}. AUD, including GST.</p>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold tracking-tight">What&rsquo;s coming</h2>
        <ol className="mt-5 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-ember">
          {coming.map((c) => <li key={c}>{c}</li>)}
        </ol>
      </div>

      <div className="flex flex-wrap gap-x-7 gap-y-4 pt-4">
        <Link href="/#delivery" className="btn-dark">Check delivery areas</Link>
        <Link href="/" className="btn-outline">Back to home</Link>
      </div>
    </SimplePage>
  );
}
