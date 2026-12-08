import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JoinGumClub } from "@/components/JoinGumClub";
import { PageShell } from "@/components/PageShell";
import { Photo } from "@/components/Photo";
import { business, gumClub } from "@/config/business";
import { bookingEnabled } from "@/lib/booking-config";

export const metadata: Metadata = {
  title: `Join ${gumClub.name} Free: Members-Only Firewood Deals`,
  description: `Join ${gumClub.name} free from ${business.name} for members-only deals and discounts on red gum firewood delivery across Central Gippsland.`,
  alternates: { canonical: gumClub.joinPath },
};

export default function GumClubPage() {
  return (
    <PageShell>
      <section className="bg-charcoal py-14 text-cream sm:py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="[&_a:hover]:text-white [&_nav]:text-cream/60 [&_span[aria-current]]:text-cream">
              <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: gumClub.name, href: gumClub.joinPath }]} />
            </div>
            <p className="eyebrow mt-10 text-gum-light">{gumClub.name}</p>
            <h1 className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">Good wood comes with perks.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
              It&rsquo;s free to join. Get members-only deals and discounts on red gum firewood, sent to your inbox first.
            </p>
            <ul className="mt-8 space-y-4">
              {gumClub.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-lg leading-snug">
                  <Check className="mt-1 size-5 shrink-0 text-ember" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-cream/75">
              <strong className="font-semibold text-cream">Signed up for a plan?</strong> You&rsquo;re already a member. It&rsquo;s included at no extra cost.{" "}
              <Link href="/#plans" className="font-semibold text-cream underline underline-offset-4">See the plans</Link>
            </p>
            <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-2xl lg:block">
              <Photo tone="dark" src="/images/gum-club.jpg" alt="A wood heater glowing with red gum, firewood stacked beneath it." sizes="600px" className="object-cover" />
            </div>
          </div>
          <div className="text-charcoal lg:col-span-5 lg:col-start-8">
            <JoinGumClub enabled={bookingEnabled} />
            <p className="mt-4 text-center text-sm text-cream/60">
              Member deals are announced to members by email and apply as described in each offer.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
