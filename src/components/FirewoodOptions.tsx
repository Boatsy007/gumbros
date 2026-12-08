import Link from "next/link";
import { Photo } from "./Photo";
import { ArrowRight, Check } from "lucide-react";
import { formatPrice, lowestWeeklyPrice, weeklyPlans } from "@/config/business";
import { orderHref } from "@/config/site";
import { GstNote } from "./GstNote";
import { assetExists } from "@/lib/assets";

const PHOTO = "/images/firewood-load.jpg";

export function FirewoodOptions() {
  const hasPhoto = assetExists(PHOTO);
  const kg = weeklyPlans.map((p) => p.kgPerWeek);
  const points = [
    `Choose ${Math.min(...kg)} kg to ${Math.max(...kg)} kg of red gum a week.`,
    "Free delivery, every week, on a regular schedule.",
    "Gum Club membership included, with member deals and our winter draw.",
  ];

  return (
    <section id="firewood" aria-labelledby="firewood-heading" className="section-y bg-white">
      <div className={`container-x grid items-center gap-10 lg:gap-16 lg:grid-cols-12`}>
        {hasPhoto && (
          <div className="reveal relative aspect-[3/2] overflow-hidden rounded-2xl bg-sand lg:col-span-6 lg:aspect-[4/5]">
            <Photo tone="light" src={PHOTO} alt="Split, seasoned red gum firewood ready for delivery." quality={85} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        )}

        <div className={hasPhoto ? "lg:col-span-6" : "lg:col-span-7"}>
          <p className="eyebrow text-gum">Red gum, on repeat</p>
          <h2 id="firewood-heading" className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">
            Good wood. Delivered weekly.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone">
            Premium seasoned Australian red gum, delivered every week. No giant woodpile, no running out, no chasing the wood bloke.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-lg text-ink">
                <Check className="mt-1 size-5 shrink-0 text-ember" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className={`reveal rounded-2xl bg-charcoal p-8 text-cream ${hasPhoto ? "lg:col-span-12" : "lg:col-span-5"}`}>
          <p className="eyebrow text-gum-light">Weekly plans</p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="text-5xl font-extrabold tracking-tight tabular-nums">From {formatPrice(lowestWeeklyPrice)}</span>
            <span className="text-cream/70">per week</span>
          </p>
          <p className="mt-3 text-cream/75">Four plan sizes, priced by weight. Delivery included.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={orderHref()} className="btn-primary">
              Book now <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/#plans" className="btn border border-cream/25 text-cream hover:bg-cream/10">Compare plans</Link>
          </div>
          <GstNote className="mt-5 text-cream/60!" />
        </div>
      </div>
    </section>
  );
}
