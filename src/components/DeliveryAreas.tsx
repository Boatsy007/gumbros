import Link from "next/link";
import { approvedAreas } from "@/config/business";
import { townBySuburb } from "@/content/towns";
import { CoverageChecker } from "./CoverageChecker";
import { SectionHeading } from "./SectionHeading";

export function DeliveryAreas() {
  return (
    <section id="delivery" aria-labelledby="delivery-heading" className="section-y bg-white">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <SectionHeading
            id="delivery-heading"
            eyebrow="Delivery areas"
            title="Do we deliver to your place?"
            intro="Based in Cowwarr, delivering red gum firewood across Central Gippsland."
          />
          <div className="reveal mt-8">
            <CoverageChecker />
          </div>
        </div>

        <div className="reveal lg:col-span-5 lg:col-start-8">
          <h3 className="eyebrow text-stone">Where we deliver now</h3>
          <ul className="mt-4 border-t border-charcoal/12">
            {approvedAreas.map((a) => (
              <li
                key={a.suburb}
                className="flex items-baseline justify-between border-b border-charcoal/12 py-4 text-lg"
              >
                {townBySuburb(a.suburb) ? (
                  <Link href={`/firewood-delivery/${townBySuburb(a.suburb)!.slug}`} className="font-semibold hover:text-ember-deep">{a.suburb}</Link>
                ) : (
                  <span className="font-semibold">{a.suburb}</span>
                )}
                <span className="text-stone tabular-nums">{a.postcode}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-stone">
            More surrounding areas will be added as they&rsquo;re approved.{" "}
            <Link href="/firewood-delivery" className="font-semibold text-ink underline underline-offset-4">All delivery areas</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
