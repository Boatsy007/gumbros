import Link from "next/link";
import { approvedAreas, business } from "@/config/business";
import { nav, routes } from "@/config/site";
import { townBySuburb } from "@/content/towns";
import { Logo } from "./Logo";

const legal = [
  { label: "Privacy policy", href: routes.privacy },
  { label: "Terms and conditions", href: routes.terms },
  { label: "Membership terms", href: routes.membershipTerms },
  { label: "Draw terms", href: routes.giveawayTerms },
];

export function Footer() {
  const year = new Date().getFullYear();
  const linkCls = "text-ink transition-colors hover:text-ember";

  return (
    <footer className="bg-white pb-20 text-[0.9375rem] lg:pb-0">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="col-span-2 lg:col-span-3">
          <Logo className="h-20 w-[8.25rem]" />
          <p className="mt-6 max-w-60 leading-relaxed text-stone">{business.product}, from {business.baseTown}, Gippsland.</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
          <h2 className="eyebrow text-stone">Explore</h2>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className={linkCls}>{n.label}</Link></li>
            ))}
            <li><Link href={routes.blog} className={linkCls}>Guides</Link></li>
            <li><Link href={routes.account} className={linkCls}>Account</Link></li>
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-stone">Service areas</h2>
          <ul className="mt-5 space-y-3 text-ink">
            {approvedAreas.map((a) => {
              const t = townBySuburb(a.suburb);
              return <li key={a.suburb}>{t ? <Link href={`/firewood-delivery/${t.slug}`} className={linkCls}>{a.suburb}</Link> : a.suburb}</li>;
            })}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-stone">Contact</h2>
          <ul className="mt-5 space-y-3 text-ink">
            {business.phone.enabled && (
              <li><a href={`tel:${business.phone.dial}`} className={linkCls}>{business.phone.display}</a></li>
            )}
            {business.email && (
              <li><a href={`mailto:${business.email}`} className={linkCls}>{business.email}</a></li>
            )}
            {!business.phone.enabled && !business.email && <li className="text-stone">Contact details coming soon.</li>}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-stone">Legal</h2>
          <ul className="mt-5 space-y-3">
            {legal.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-charcoal/10 py-8 text-sm text-stone sm:flex-row sm:justify-between">
        <p>&copy; {year} {business.name}. All rights reserved.</p>
        <p>Prices in AUD, including GST.</p>
      </div>
    </footer>
  );
}
