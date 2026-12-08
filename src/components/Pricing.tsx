"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarCheck, Check, Truck } from "lucide-react";
import { earlyBird, formatPrice, products, subscription } from "@/config/business";
import { orderHref } from "@/config/site";
import { quote, type Purchase } from "@/lib/pricing";
import { assetExists } from "@/lib/assets";
import { Photo } from "./Photo";
import { useEarlyBird } from "./useEarlyBird";

const tabs: { id: Purchase; label: string }[] = [
  { id: "one-off", label: "One-Off Delivery" },
  { id: "subscription", label: "Monthly Winter Subscription" },
];

export function Pricing() {
  const [purchase, setPurchase] = useState<Purchase>("one-off");
  const eb = useEarlyBird();
  const ebOn = eb.enabled && eb.open;

  // "/#subscriptions" (e.g. the hero's secondary button) opens the subscription tab.
  useEffect(() => {
    const sync = () => window.location.hash === "#subscriptions" && setPurchase("subscription");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section-y">
      <span id="subscriptions" className="block scroll-mt-28" aria-hidden />
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gum">Red gum by the cubic metre</p>
          <h2 id="pricing-heading" className="mt-4 text-headline font-extrabold text-balance [font-stretch:92%]">
            Pick your wood. We&rsquo;ll bring it.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone sm:text-xl">
            Buy once, or get a delivery every month of winter. Every price includes GST and free delivery.
          </p>
        </div>

        <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 rounded-2xl bg-ember-action px-5 py-3.5 text-white sm:mt-10">
          <Truck className="size-6 shrink-0" aria-hidden />
          <p className="font-bold">Free delivery on every order. No hidden fees in our delivery areas.</p>
        </div>

        <div role="tablist" aria-label="How would you like to buy?" className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-1 rounded-full bg-sand p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={purchase === t.id}
              aria-controls="pricing-panel"
              onClick={() => setPurchase(t.id)}
              className={`min-h-12 rounded-full px-3 text-sm font-bold transition-colors sm:text-[0.9375rem] ${purchase === t.id ? "bg-charcoal text-cream shadow" : "text-ink hover:bg-white/60"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="pricing-panel" role="tabpanel" className="mt-6">
          {purchase === "one-off" && ebOn && (
            <div className="mx-auto mb-6 max-w-3xl rounded-2xl border-2 border-ember bg-white px-6 py-5 text-center">
              <p className="text-2xl font-extrabold tracking-tight">{earlyBird.headline}</p>
              <p className="mt-1 text-stone">{earlyBird.copy}</p>
              {eb.live && eb.remaining !== undefined && (
                <p className="mt-2 font-bold text-ember-deep tabular-nums">
                  {eb.remaining} of {eb.cap} early bird orders left
                </p>
              )}
            </div>
          )}
          {purchase === "subscription" && (
            <p className="mx-auto mb-6 max-w-3xl text-center text-[0.9375rem] leading-relaxed text-stone">
              <strong className="text-ink">A five-month winter subscription, not a forever one.</strong> One delivery a month from{" "}
              {subscription.firstMonth} to {subscription.lastMonth}, $30 off every delivery. It ends after August and never renews without your OK.
            </p>
          )}

          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {products.map((p) => {
              const q = quote(p.id, purchase, ebOn)!;
              const photo = assetExists(p.image);
              return (
                <li key={p.id} className={`reveal relative flex flex-col rounded-2xl bg-white p-5 sm:p-6`}>
                  {photo && (
                    <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                      <Photo tone="light" src={p.image} alt={`${p.name} of split red gum firewood`} quality={85} sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <h3 className="text-2xl font-extrabold tracking-tight">{p.name}</h3>
                  <p className="text-[0.9375rem] text-stone">
                    {p.m3} m³ of premium seasoned red gum{purchase === "subscription" ? ", every month" : ""}
                  </p>

                  <div className="mt-5">
                    {purchase === "one-off" && q.earlyBird && (
                      <p className="text-lg font-semibold text-stone tabular-nums">
                        <span className="sr-only">Was </span>
                        <s>{formatPrice(p.price)}</s>
                      </p>
                    )}
                    <p className="flex items-baseline gap-1.5">
                      <span className="text-5xl font-extrabold tracking-tight text-ember tabular-nums">{formatPrice(q.perDelivery)}</span>
                      <span className="font-semibold text-ember">{purchase === "subscription" ? "/month" : ""}</span>
                    </p>
                    <p className="mt-1 text-sm text-stone">Including GST and delivery</p>
                  </div>

                  <ul className="mt-5 space-y-2 text-[0.9375rem]">
                    <li className="flex gap-2 font-semibold">
                      <Truck className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden /> Free delivery
                    </li>
                    {purchase === "one-off" && q.earlyBird && (
                      <li className="flex gap-2 font-semibold text-ember-deep">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> Early bird: save {formatPrice(q.saving)}
                      </li>
                    )}
                    {purchase === "one-off" && q.bulkSaving > 0 && (
                      <li className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-gum" aria-hidden /> Save {formatPrice(q.bulkSaving)} vs {p.m3} × 1 m³
                      </li>
                    )}
                    {purchase === "subscription" && (
                      <>
                        <li className="flex gap-2">
                          <CalendarCheck className="mt-0.5 size-4 shrink-0 text-gum" aria-hidden /> 5 deliveries, April to August
                        </li>
                        <li className="flex gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-gum" aria-hidden /> Season total {formatPrice(q.total)}
                        </li>
                        <li className="flex gap-2 font-semibold text-ember-deep">
                          <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> Save {formatPrice(q.saving)} across winter
                        </li>
                      </>
                    )}
                  </ul>

                  <Link
                    href={orderHref(p.id, purchase)}
                    className={`mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full text-[0.9375rem] font-bold transition-colors bg-charcoal text-cream hover:bg-ember-action`}
                  >
                    {purchase === "subscription" ? `Subscribe: ${p.m3} m³ monthly` : `Order ${p.m3} m³`}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 text-center text-sm text-stone">
            {purchase === "one-off"
              ? `One-off orders are paid at checkout and delivered in the winter 2027 month you choose. Early bird pricing is for one-off orders only and can't be combined with the subscription.`
              : `Subscription prices are $30 less than our standard one-off price, every delivery. Early bird pricing doesn't apply to subscriptions.`}{" "}
            All prices AUD, including GST.
          </p>
        </div>
      </div>
    </section>
  );
}
