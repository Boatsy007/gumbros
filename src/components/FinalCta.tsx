import Link from "next/link";
import { orderHref } from "@/config/site";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-ember text-white">
      <div className="container-x flex flex-col items-start gap-10 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="final-cta-heading" className="reveal max-w-4xl text-display font-extrabold text-balance [font-stretch:92%]">
          Cold house? We&rsquo;ve got wood.
        </h2>
        <Link href={orderHref()} className="btn min-h-14 shrink-0 bg-charcoal px-9 text-base text-cream hover:bg-black">
          Order firewood
        </Link>
      </div>
    </section>
  );
}
