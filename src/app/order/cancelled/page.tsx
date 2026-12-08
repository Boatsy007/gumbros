import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { getDeps } from "@/lib/server/deps";
import { abandonCheckout } from "@/lib/server/orders";

export const metadata: Metadata = { title: "Checkout cancelled", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CancelledPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  const deps = await getDeps();
  // Ends the Stripe session so any early bird place goes straight back to the pool.
  if (deps && ref && /^GF-[0-9A-F]{6}$/.test(ref)) await abandonCheckout(deps, ref).catch(() => null);

  return (
    <PageShell>
      <section className="section-y bg-cream">
        <div className="container-x max-w-2xl">
          <h1 className="text-headline font-extrabold [font-stretch:92%]">No worries. Nothing was charged.</h1>
          <p className="mt-4 text-lg text-stone">Your checkout was cancelled. Your firewood is still here whenever you&rsquo;re ready.</p>
          <Link href="/order" className="btn-primary mt-8">Back to your order</Link>
        </div>
      </section>
    </PageShell>
  );
}
