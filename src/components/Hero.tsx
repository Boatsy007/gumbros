import Link from "next/link";
import { Photo } from "./Photo";
import { ArrowRight } from "lucide-react";
import { orderHref } from "@/config/site";
import { season } from "@/config/business";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-charcoal text-white lg:h-[min(calc(100svh-5rem),52rem)] lg:min-h-[36rem]"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        <Photo
          tone="dark"
          src="/images/hero.jpg"
          alt="A big bearded bloke in a sparkly blue princess dress and tiara laughs in a leather recliner, beer in hand, beside a roaring wood heater."
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[68%_25%] lg:object-[70%_22%]"
        />
        {/* Contrast scrim behind the headline (desktop) and a soft fade into the text panel (mobile). */}
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(25,25,25,0.86)_0%,rgba(25,25,25,0.62)_34%,rgba(25,25,25,0)_62%)] lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-[linear-gradient(0deg,#191919,rgba(25,25,25,0))] lg:hidden" />
      </div>

      <div className="container-x relative lg:flex lg:h-full lg:items-center">
        <div className="max-w-[38rem] pt-6 pb-14 sm:pt-8 sm:pb-16 lg:py-0">
          <p className="hero-in mb-5 inline-flex items-center gap-2 rounded-full bg-ember-action px-4 py-1.5 text-sm font-bold text-white">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-white" />
            {season.name} sign-ups now open
          </p>
          <h1 id="hero-heading" className="hero-in text-display font-extrabold text-balance [font-stretch:92%]">
            Don&rsquo;t stay <span className="text-ember">frozen</span> this winter.
          </h1>
          <p className="hero-in-delay mt-5 max-w-[28rem] text-lg leading-relaxed text-white/85 sm:mt-7 sm:text-xl">
            Premium red gum, delivered weekly, fortnightly or monthly. Sign up now for guaranteed delivery from {season.firstDeliveries}. Cancel anytime.
          </p>
          <div className="hero-in-delay mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
            <Link href={orderHref()} className="btn-primary min-h-14 px-8 text-base">
              Sign up now
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/#plans"
              className="btn min-h-14 border border-white/35 px-8 text-base text-white hover:border-white hover:bg-white hover:text-charcoal"
            >
              See the plans
            </Link>
          </div>
          <p className="hero-in-delay mt-5 text-sm font-semibold text-white/75">Delivery spots are limited. First in, first served.</p>
        </div>
      </div>
    </section>
  );
}
