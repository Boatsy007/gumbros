import Link from "next/link";
import { Photo } from "./Photo";
import { ArrowRight } from "lucide-react";
import { formatPrice, lowestWeeklyPrice, oneOff } from "@/config/business";
import { orderHref } from "@/config/site";
import { GstNote } from "./GstNote";
import { assetExists } from "@/lib/assets";

const PHOTO = "/images/firewood-load.jpg";

export function FirewoodOptions() {
  const options = [
    {
      label: "One-off",
      title: oneOff.name,
      body: oneOff.summary,
      price: formatPrice(oneOff.pricePerCubicMetre),
      suffix: `per ${oneOff.unit}`,
      note: null as string | null,
      cta: "Book a load",
      href: orderHref(oneOff.id),
      primary: true,
    },
    {
      label: "Weekly",
      title: "Weekly delivery",
      body: "Keep your fire going with regular firewood deliveries.",
      price: `From ${formatPrice(lowestWeeklyPrice)}`,
      suffix: "per week",
      note: "Includes scheduled delivery and Gum Club membership.",
      cta: "Book weekly delivery",
      href: orderHref("weekly"),
      primary: false,
    },
  ];

  const hasPhoto = assetExists(PHOTO);

  return (
    <section id="firewood" aria-labelledby="firewood-heading" className="section-y bg-white">
      <div className={`container-x grid items-center gap-10 lg:gap-16 ${hasPhoto ? "lg:grid-cols-12" : ""}`}>
        {hasPhoto && (
        <div className="reveal relative aspect-[3/2] overflow-hidden rounded-2xl bg-sand lg:col-span-6 lg:aspect-[4/5]">
          <Photo
            tone="light"
            src={PHOTO}
            alt="A freshly delivered load of split, seasoned red gum firewood."
            quality={85}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        )}

        <div className={hasPhoto ? "lg:col-span-6" : ""}>
          <p className="eyebrow text-gum">Red gum firewood</p>
          <h2 id="firewood-heading" className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">
            Good wood. Delivered.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone">
            Seasoned Australian red gum for slow, hot fires. Grab a load when you need it, or put it on repeat.
          </p>

          <div className={`mt-10 border-y border-charcoal/10 ${hasPhoto ? "divide-y divide-charcoal/10" : "grid divide-y divide-charcoal/10 md:grid-cols-2 md:divide-x md:divide-y-0"}`}>
            {options.map((o) => (
              <article key={o.title} className={hasPhoto ? "grid gap-5 py-8 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8" : "flex flex-col items-start gap-6 py-8 md:px-10 md:first:pl-0 md:last:pr-0"}>
                <div>
                  <p className="eyebrow text-stone">{o.label}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{o.title}</h3>
                  <p className="mt-2 text-stone">{o.body}</p>
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-4xl font-extrabold tracking-tight text-ember tabular-nums sm:text-5xl">{o.price}</span>
                    <span className="text-stone">{o.suffix}</span>
                  </p>
                  {o.note && <p className="mt-2 text-[0.9375rem] text-ink">{o.note}</p>}
                </div>
                <Link href={o.href} className={o.primary ? "btn-primary" : "btn-dark"}>
                  {o.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
          <GstNote className="mt-5" />
        </div>
      </div>
    </section>
  );
}
