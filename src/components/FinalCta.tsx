import Link from "next/link";
import { CalendarCheck, Tag, Truck } from "lucide-react";
import { earlyBird, season } from "@/config/business";
import { orderHref } from "@/config/site";

export function FinalCta() {
  const reasons = [
    { icon: Truck, title: "Free delivery", body: "Every order, every delivery, anywhere in our delivery areas. No hidden fees." },
    { icon: Tag, title: earlyBird.enabled ? "Early bird: save $50" : "Better value in bulk", body: earlyBird.enabled ? `$50 off any one-off order, for our first ${earlyBird.cap} early bird orders.` : "Save on 2 and 3 cubic metre orders." },
    { icon: CalendarCheck, title: "One-off or monthly", body: `Buy once, or get a delivery every month from ${season.firstDeliveries} to ${season.lastDeliveries}.` },
  ];

  return (
    <section aria-labelledby="final-cta-heading" className="bg-ember text-white">
      <div className="container-x py-16 sm:py-24">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-white/80">{season.name}</p>
            <h2 id="final-cta-heading" className="reveal mt-4 max-w-4xl text-display font-extrabold text-balance [font-stretch:92%]">
              Get winter sorted.
            </h2>
          </div>
          <Link href={orderHref()} className="btn min-h-14 shrink-0 bg-charcoal px-9 text-base text-cream hover:bg-black">
            Order Your Firewood
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 border-t border-white/25 pt-10 sm:grid-cols-3 sm:gap-10">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon className="size-7 text-white" strokeWidth={1.75} aria-hidden />
              <p className="mt-3 text-xl font-bold tracking-tight">{title}</p>
              <p className="mt-1 text-white/85">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
