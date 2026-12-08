import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { checkedOn } from "@/content/competitors";
import { ComparisonTable } from "./ComparisonTable";
import { SectionHeading } from "./SectionHeading";

const fmt = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Melbourne" });

export function Compare() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="section-y bg-cream">
      <div className="container-x">
        <SectionHeading
          id="compare-heading"
          eyebrow="How we compare"
          title="Same red gum. No giant woodpile."
          intro="Red gum on a regular schedule with free delivery, instead of one big truckload. Here's how we compare with another local supplier, using the details they publish."
        />
        <div className="reveal mt-10">
          <ComparisonTable compact />
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm text-stone">
            Rosedale Firewood&rsquo;s details are from their published pages, checked {fmt.format(new Date(checkedOn))}, and may change. Confirm with them before ordering.
          </p>
          <Link href="/blog/gippsland-firewood-vs-rosedale-firewood" className="inline-flex shrink-0 items-center gap-2 font-semibold text-ember-deep">
            Full comparison and sources <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
