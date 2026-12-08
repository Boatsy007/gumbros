import Link from "next/link";
import { Photo } from "./Photo";
import { ChevronRight, Crown, Flame, Truck } from "lucide-react";
import { formatPrice, weeklyPlans } from "@/config/business";
import { orderHref } from "@/config/site";
import { GstNote } from "./GstNote";
import { assetExists } from "@/lib/assets";

const perks = [
  { icon: Crown, title: "Gum Club included", body: "Membership comes with every weekly plan." },
  { icon: Truck, title: "Free weekly delivery", body: "On a regular schedule. No chasing the wood bloke." },
  { icon: Flame, title: "Premium red gum", body: "Dense Australian hardwood. Long burns, big heat." },
];

export function WeeklyPlans() {
  const hasPhotos = weeklyPlans.every((p) => assetExists(p.image));

  return (
    <section id="plans" aria-labelledby="plans-heading" className="section-y">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gum">Weekly plans</p>
          <h2 id="plans-heading" className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">
            Never run out of wood again.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone sm:text-xl">
            Choose how much firewood you need. We&rsquo;ll take care of the rest.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {weeklyPlans.map((plan) => (
            <li key={plan.id} className="reveal">
              <Link
                href={orderHref(plan.id)}
                aria-label={`${plan.name}: ${plan.kgPerWeek} kilograms per week, ${formatPrice(plan.weeklyPrice)} per week. Book this plan.`}
                className={`group grid h-full items-center gap-5 rounded-2xl bg-white p-3 pr-5 ${hasPhotos ? "grid-cols-[7.5rem_1fr]" : "grid-cols-1 px-5 py-5"} transition-shadow duration-300 hover:shadow-[0_20px_50px_-24px_rgba(25,25,25,0.35)] sm:grid-cols-1 sm:items-stretch sm:p-4 sm:pr-4`}
              >
                {hasPhotos && (
                <div className="relative aspect-square overflow-hidden rounded-xl bg-sand sm:aspect-[4/3]">
                  <Photo
                    tone="light"
                    src={plan.image}
                    alt={`About ${plan.kgPerWeek} kg of split red gum firewood`}
                    quality={85}
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 120px"
                    className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                  />
                </div>
                )}
                <div className="relative sm:flex sm:h-full sm:flex-col sm:px-2 sm:pt-2 sm:pb-3">
                  <ChevronRight className="absolute top-1/2 right-0 size-5 -translate-y-1/2 text-stone sm:hidden" aria-hidden />
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{plan.name}</h3>
                  <p className="mt-1 text-[0.9375rem] text-stone">
                    <span className="font-semibold text-ink tabular-nums">{plan.kgPerWeek} kg</span> per week
                  </p>
                  <p className="mt-3 flex items-baseline gap-1 sm:mt-5">
                    <span className="text-3xl font-extrabold tracking-tight text-ember tabular-nums sm:text-[2.75rem]">
                      {formatPrice(plan.weeklyPrice)}
                    </span>
                    <span className="font-semibold text-ember">/week</span>
                  </p>
                  <p className="mt-2 mb-5 hidden text-[0.9375rem] leading-snug text-stone sm:block">{plan.tagline}</p>
                  <span className="mt-auto hidden min-h-11 w-full items-center justify-center rounded-full bg-charcoal text-[0.9375rem] font-semibold text-cream transition-colors group-hover:bg-ember-action sm:inline-flex">
                    Book {plan.name}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="reveal mt-5 grid gap-6 rounded-2xl bg-white px-6 py-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-charcoal/10 sm:px-0">
          {perks.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4 sm:px-8">
              <Icon className="mt-0.5 size-7 shrink-0 text-ember" strokeWidth={1.75} aria-hidden />
              <div>
                <p className="font-bold tracking-tight">{title}</p>
                <p className="mt-1 text-[0.9375rem] leading-snug text-stone">{body}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-sm text-stone">
          Every weekly plan includes premium red gum, free weekly delivery, Gum Club membership and entry into the monthly
          winter draw, subject to the promotional terms.
        </p>
        <GstNote className="mt-1 text-center" />
      </div>
    </section>
  );
}
