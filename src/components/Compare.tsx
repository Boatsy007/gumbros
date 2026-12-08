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
          title="Same wood. Way less mucking around."
          intro="Red gum by the metre or by the week, with every price published. Here's how we stack up against other local suppliers, using what they publish."
        />
        <div className="reveal mt-10">
          <ComparisonTable compact only={["rosedale-firewood", "aaa-firewood"]} />
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm text-stone">
            Other suppliers&rsquo; details are from their published pages, checked {fmt.format(new Date(checkedOn))}, and may change. Confirm with them before ordering.
          </p>
          <Link href="/blog/firewood-suppliers-central-gippsland-compared" className="inline-flex shrink-0 items-center gap-2 font-semibold text-ember-deep">
            Full comparison and sources <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
