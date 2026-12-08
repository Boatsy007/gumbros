"use client";

import Link from "next/link";
import { Check, CheckCircle2, MapPin } from "lucide-react";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { submitBooking, type BookingResult } from "@/app/book/actions";
import { approvedAreas, formatPrice, oneOff, weeklyPlans } from "@/config/business";
import { routes } from "@/config/site";
import { checkCoverage, findBookableSuburb } from "@/lib/coverage";
import { quote, type BookingChoice } from "@/lib/pricing";

const field =
  "min-h-13 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal placeholder:text-stone/70 focus:border-charcoal focus:outline-none";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-charcoal/10 py-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl">
        <span className="grid size-8 place-items-center rounded-full bg-charcoal text-sm text-cream tabular-nums">{n}</span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Option({
  selected,
  onSelect,
  children,
  name,
  value,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
  name: string;
  value: string;
}) {
  return (
    <label
      className={`relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember ${
        selected ? "border-charcoal bg-white ring-1 ring-charcoal" : "border-charcoal/15 bg-white hover:border-charcoal/40"
      }`}
    >
      <input type="radio" name={name} value={value} checked={selected} onChange={onSelect} className="sr-only" />
      <span
        aria-hidden
        className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? "border-ember-action bg-ember-action" : "border-charcoal/30"}`}
      >
        {selected && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
      <span className="flex flex-1 items-baseline justify-between gap-4">{children}</span>
    </label>
  );
}

export function BookingFlow({ initial, initialSuburb = "", enabled }: { initial: BookingChoice; initialSuburb?: string; enabled: boolean }) {
  const [choice, setChoice] = useState<BookingChoice>(initial);
  const [suburb, setSuburb] = useState(initialSuburb);
  const [checkedSuburb, setCheckedSuburb] = useState(initialSuburb);
  const [startedAt] = useState(() => Date.now());
  const successRef = useRef<HTMLHeadingElement>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [pending, startTransition] = useTransition();
  const ids = { suburb: useId(), street: useId(), name: useId(), phone: useId(), email: useId(), notes: useId() };

  const q = quote(choice);
  const coverage = checkedSuburb.trim() ? checkCoverage(checkedSuburb) : null;
  const bookable = findBookableSuburb(suburb);

  useEffect(() => {
    if (result?.ok) successRef.current?.focus();
  }, [result]);

  if (result?.ok) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <CheckCircle2 className="mx-auto size-14 text-gum" aria-hidden />
        <h2 ref={successRef} tabIndex={-1} className="mt-6 text-4xl font-extrabold tracking-tight focus:outline-none">Booking request received.</h2>
        <p className="mt-4 text-lg text-stone">
          Reference <strong className="text-charcoal">{result.reference}</strong>. We&rsquo;ll be in touch to confirm your
          delivery. Nothing has been charged.
        </p>
        <Link href="/" className="btn-dark mt-8">Back to home</Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => setResult(await submitBooking(fd)));
      }}
      className="grid gap-10 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-7">
        <Step n={1} title="Choose your firewood">
          <fieldset>
            <legend className="sr-only">Order type</legend>
            <div className="grid grid-cols-2 gap-2 rounded-full bg-sand p-1">
              {(["weekly", "one-off"] as const).map((k) => (
                <label
                  key={k}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-full text-[0.9375rem] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember ${
                    choice.kind === k ? "bg-white text-charcoal shadow-sm" : "text-stone hover:text-charcoal"
                  }`}
                >
                  <input
                    type="radio"
                    name="kind"
                    value={k}
                    checked={choice.kind === k}
                    onChange={() =>
                      setChoice(k === "one-off" ? { kind: k, quantity: oneOff.quantities[0] } : { kind: k, planId: weeklyPlans[1]!.id })
                    }
                    className="sr-only"
                  />
                  {k === "one-off" ? "One-off load" : "Weekly plan"}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5 grid gap-2.5">
            <legend className="sr-only">{choice.kind === "one-off" ? "How much firewood" : "Weekly plan"}</legend>
            {choice.kind === "one-off"
              ? oneOff.quantities.map((qty) => (
                  <Option key={qty} name="quantity" value={String(qty)} selected={choice.quantity === qty} onSelect={() => setChoice({ kind: "one-off", quantity: qty })}>
                    <span className="font-semibold">
                      {qty} {oneOff.unit}
                      {qty > 1 ? "s" : ""}
                    </span>
                    <span className="font-bold tabular-nums">{formatPrice(qty * oneOff.pricePerCubicMetre)}</span>
                  </Option>
                ))
              : weeklyPlans.map((p) => (
                  <Option key={p.id} name="planId" value={p.id} selected={choice.planId === p.id} onSelect={() => setChoice({ kind: "weekly", planId: p.id })}>
                    <span>
                      <span className="font-semibold">{p.name}</span>
                      <span className="ml-2 text-stone">{p.kgPerWeek} kg / week</span>
                    </span>
                    <span className="font-bold tabular-nums">
                      {formatPrice(p.weeklyPrice)}
                      <span className="font-medium text-stone">/wk</span>
                    </span>
                  </Option>
                ))}
          </fieldset>
        </Step>

        <Step n={2} title="Where are we delivering?">
          <label htmlFor={ids.suburb} className="mb-2 block text-sm font-semibold">Suburb</label>
          <input
            id={ids.suburb}
            name="suburb"
            value={suburb}
            onChange={(e) => {
              setSuburb(e.target.value);
              if (findBookableSuburb(e.target.value)) setCheckedSuburb(e.target.value);
            }}
            onBlur={() => setCheckedSuburb(suburb)}
            autoComplete="address-level2"
            placeholder="e.g. Traralgon"
            className={field}
            list="gumbros-suburbs"
            required
          />
          <datalist id="gumbros-suburbs">
            {approvedAreas.map((a) => <option key={a.suburb} value={a.suburb} />)}
          </datalist>
          <p aria-live="polite" className="mt-2 min-h-6 text-sm">
            {coverage?.status === "covered" && coverage.via === "suburb" && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-gum">
                <MapPin className="size-4" aria-hidden /> We deliver to {coverage.matches.map((m) => m.suburb).join(" and ")}.
              </span>
            )}
            {coverage?.status === "covered" && coverage.via === "postcode" && (
              <span className="text-ink">Please enter your suburb name: {coverage.matches.map((m) => m.suburb).join(" or ")}?</span>
            )}
            {coverage?.status === "unconfirmed" && (
              <span className="text-ink">We can&rsquo;t confirm delivery there yet. We deliver to {approvedAreas.map((a) => a.suburb).join(", ")}.</span>
            )}
          </p>
          {enabled && (
            <>
              <label htmlFor={ids.street} className="mt-4 mb-2 block text-sm font-semibold">Street address</label>
              <input id={ids.street} name="street" autoComplete="street-address" placeholder="12 Example Road" className={field} required />
            </>
          )}
        </Step>

        <Step n={3} title="Your details">
          {enabled ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={ids.name} className="mb-2 block text-sm font-semibold">Full name</label>
                <input id={ids.name} name="name" autoComplete="name" className={field} required />
              </div>
              <div>
                <label htmlFor={ids.phone} className="mb-2 block text-sm font-semibold">Mobile</label>
                <input id={ids.phone} name="phone" type="tel" autoComplete="tel" className={field} required />
              </div>
              <div>
                <label htmlFor={ids.email} className="mb-2 block text-sm font-semibold">Email</label>
                <input id={ids.email} name="email" type="email" autoComplete="email" className={field} required />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={ids.notes} className="mb-2 block text-sm font-semibold">
                  Where should we drop it? <span className="font-normal text-stone">(optional)</span>
                </label>
                <textarea
                  id={ids.notes}
                  name="notes"
                  rows={3}
                  placeholder="e.g. Down the side of the house, next to the shed. Watch the dog."
                  className={`${field} py-3`}
                />
              </div>
              <div aria-hidden className="hidden">
                <input name="company" tabIndex={-1} autoComplete="off" />
                <input type="hidden" name="t" value={startedAt} />
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-sand p-5 text-ink">
              <p className="font-semibold">Online booking opens very soon.</p>
              <p className="mt-1 text-[0.9375rem] text-stone">
                You can check pricing and delivery here now. We&rsquo;re not taking details through the website just yet.
              </p>
            </div>
          )}
        </Step>
      </div>

      <aside className="lg:col-span-5">
        <div className="rounded-2xl bg-charcoal p-6 text-cream sm:p-8 lg:sticky lg:top-28">
          <p className="eyebrow text-gum-light">Your order</p>
          {q && (
            <>
              <p className="mt-4 text-2xl font-bold tracking-tight">{q.title}</p>
              <p className="mt-1 text-cream/70">{q.detail}</p>
              <p className="mt-6 flex items-baseline gap-2 border-t border-cream/12 pt-6">
                <span className="text-5xl font-extrabold tracking-tight tabular-nums">{formatPrice(q.amount)}</span>
                <span className="text-cream/70">{q.cadence === "week" ? "per week" : "total"}</span>
              </p>
              <p className="mt-2 text-sm text-cream/60">AUD, including GST. {q.deliveryNote}</p>
            </>
          )}

          {result && !result.ok && (
            <p role="alert" className="mt-6 rounded-lg bg-ember/15 px-4 py-3 text-sm text-cream">{result.error}</p>
          )}

          {enabled ? (
            <button type="submit" disabled={pending || !bookable} className="btn-primary mt-8 min-h-14 w-full text-base disabled:cursor-not-allowed disabled:opacity-50">
              {pending ? "Sending…" : "Request booking"}
            </button>
          ) : (
            <span className="btn mt-8 min-h-14 w-full cursor-not-allowed bg-cream/10 text-base text-cream/60" aria-disabled>
              Booking opens soon
            </span>
          )}
          <p className="mt-4 text-center text-xs leading-relaxed text-cream/55">
            No payment is taken online. We&rsquo;ll confirm your delivery before anything is charged.{" "}
            <Link href={routes.privacy} className="text-cream underline underline-offset-2 hover:text-white">Privacy</Link>
          </p>
        </div>
      </aside>
    </form>
  );
}
