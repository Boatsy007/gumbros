import Link from "next/link";
import { Photo } from "./Photo";
import { Check } from "lucide-react";
import { gumClub } from "@/config/business";
import { orderHref, routes } from "@/config/site";

export function GumClub() {
  return (
    <section id="gum-club" aria-labelledby="gum-club-heading" className="section-y bg-charcoal text-cream">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="reveal relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-2xl sm:aspect-[3/2] sm:max-w-none lg:col-span-5 lg:aspect-[4/5] lg:max-w-[28rem]">
          <Photo
            tone="dark"
            src="/images/gum-club.jpg"
            alt="A wood heater glowing with red gum, firewood stacked beneath it."
            quality={85}
            sizes="(min-width: 1024px) 448px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="reveal lg:col-span-7">
          <p className="eyebrow text-gum-light">{gumClub.name}</p>
          <h2 id="gum-club-heading" className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">
            Good wood comes with perks.
          </h2>

          <div className="mt-8 rounded-2xl border border-cream/12 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-2xl font-bold tracking-tight">Members get</h3>
            <ul className="mt-6 space-y-4 border-t border-cream/12 pt-6">
              {gumClub.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-lg leading-snug">
                  <Check className="mt-1 size-5 shrink-0 text-ember" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={orderHref("gum-club")} className="btn-primary">
                Join the Gum Club
              </Link>
              <Link href={routes.giveawayTerms} className="text-sm text-cream/65 transition-colors hover:text-cream">
                Draw terms
              </Link>
            </div>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-cream/75">
            <strong className="font-semibold text-cream">On a weekly plan?</strong> You&rsquo;re already in. Membership is
            included in every weekly plan at no extra cost.
          </p>
        </div>
      </div>
    </section>
  );
}
