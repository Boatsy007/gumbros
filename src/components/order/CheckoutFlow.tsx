"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useState } from "react";
import { Check, Lock, Truck } from "lucide-react";
import { approvedAreas, deliveryPeriods, earlyBird, formatPrice, products, subscription, type ProductId } from "@/config/business";
import { routes } from "@/config/site";
import { quote, type Purchase } from "@/lib/pricing";
import { startCheckout, type CheckoutState } from "@/app/order/actions";

const field =
  "min-h-13 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal placeholder:text-stone/70 focus:border-charcoal focus:outline-none aria-[invalid=true]:border-red-600";

function Choice({ name, value, selected, onSelect, children }: { name: string; value: string; selected: boolean; onSelect: () => void; children: React.ReactNode }) {
  return (
    <label
      className={`relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember ${
        selected ? "border-charcoal bg-white ring-1 ring-charcoal" : "border-charcoal/15 bg-white hover:border-charcoal/40"
      }`}
    >
      <input type="radio" name={name} value={value} checked={selected} onChange={onSelect} className="sr-only" />
      <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? "border-ember-action bg-ember-action" : "border-charcoal/30"}`}>
        {selected && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
      <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">{children}</span>
    </label>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-charcoal/10 pt-8 first:border-0 first:pt-0">
      <legend className="flex items-center gap-3 text-2xl font-bold tracking-tight">
        <span className="grid size-8 place-items-center rounded-full bg-charcoal text-sm text-cream">{n}</span>
        {title}
      </legend>
      <div className="mt-5 space-y-4">{children}</div>
    </fieldset>
  );
}

export type CheckoutFlowProps = {
  initialProduct: ProductId;
  initialPurchase: Purchase;
  /** Server-side early bird state when the page loaded. */
  earlyBirdOpen: boolean;
  earlyBirdRemaining: number | null;
  enabled: boolean;
  subscriptionsEnabled: boolean;
};

export function CheckoutFlow(props: CheckoutFlowProps) {
  const [productId, setProductId] = useState<ProductId>(props.initialProduct);
  const [purchase, setPurchase] = useState<Purchase>(props.initialPurchase);
  const [ebOpen, setEbOpen] = useState(props.earlyBirdOpen);
  const [period, setPeriod] = useState<string>("");
  const [suburb, setSuburb] = useState("");
  const [postcode, setPostcode] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [state, action, pending] = useActionState<CheckoutState, FormData>(startCheckout, { status: "idle" });
  const id = useId();

  // A price change from the server (early bird just opened or closed) updates the prices shown.
  const [seenState, setSeenState] = useState(state);
  const [edited, setEdited] = useState(false);
  if (state !== seenState) {
    setSeenState(state);
    setEdited(false);
    if (state.status === "price_changed") setEbOpen(state.earlyBird);
  }
  useEffect(() => {
    if (state.status === "redirect") window.location.assign(state.url);
  }, [state]);

  const q = quote(productId, purchase, ebOpen)!;
  // Field errors from the last attempt disappear as soon as the customer starts fixing things.
  const errors = state.status === "error" && !edited ? (state.errors ?? {}) : {};
  const area = approvedAreas.find((a) => a.suburb === suburb);
  const postcodeMismatch = Boolean(area && /^\d{4}$/.test(postcode) && postcode !== area.postcode);
  const canSubmit = props.enabled && (purchase === "one-off" || props.subscriptionsEnabled);
  const err = (k: keyof typeof errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-sm font-semibold text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const periodName = deliveryPeriods.find((d) => d.id === period)?.label;

  return (
    <form
      onSubmit={(e) => {
        // Submit via a transition so a failed validation doesn't clear what the customer typed.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      onChange={() => setEdited(true)}
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
      noValidate
    >
      <input type="hidden" name="expectEarlyBird" value={purchase === "one-off" && ebOpen ? "true" : ""} />
      <div aria-hidden className="absolute -left-[9999px]">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="t" value={startedAt} />

      <div className="space-y-10 lg:col-span-7">
        <Step n={1} title="Your firewood">
          <div role="radiogroup" aria-label="Purchase type" className="grid grid-cols-2 gap-1 rounded-full bg-sand p-1">
            {(["one-off", "subscription"] as const).map((p) => (
              <label key={p} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-full px-3 text-center text-sm font-bold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ember sm:text-[0.9375rem] ${purchase === p ? "bg-charcoal text-cream" : "text-ink"}`}>
                <input type="radio" name="purchase" value={p} checked={purchase === p} onChange={() => setPurchase(p)} className="sr-only" />
                {p === "one-off" ? "One-Off Delivery" : "Monthly Winter Subscription"}
              </label>
            ))}
          </div>

          {purchase === "subscription" && (
            <p className="rounded-xl bg-white p-4 text-[0.9375rem] leading-relaxed text-stone">
              <strong className="text-ink">Five deliveries, then it ends.</strong> One delivery a month in April, May, June, July and August 2027, at $30 less than
              our one-off price every time. It isn&rsquo;t a year-round subscription and never renews for another winter without your OK.
            </p>
          )}
          {purchase === "one-off" && ebOpen && (
            <p className="rounded-xl border-2 border-ember bg-white p-4 text-[0.9375rem]">
              <strong>{earlyBird.headline}</strong> Early bird pricing is applied below.
              {props.earlyBirdRemaining !== null && <> {props.earlyBirdRemaining} of {earlyBird.cap} early bird orders left.</>}
            </p>
          )}

          <div className="space-y-3">
            {products.map((p) => {
              const pq = quote(p.id, purchase, ebOpen)!;
              return (
                <Choice key={p.id} name="productId" value={p.id} selected={productId === p.id} onSelect={() => setProductId(p.id)}>
                  <span className="font-bold">{p.name}</span>
                  <span className="tabular-nums">
                    {purchase === "one-off" && pq.earlyBird && <s className="mr-2 text-stone">{formatPrice(p.price)}</s>}
                    <strong>{formatPrice(pq.perDelivery)}</strong>
                    {purchase === "subscription" && <span className="text-stone"> /month</span>}
                  </span>
                </Choice>
              );
            })}
          </div>
          {err("productId")}

          {purchase === "one-off" ? (
            <div>
              <p id={`${id}-period`} className="mb-2 font-semibold">
                Delivery month
              </p>
              <div role="radiogroup" aria-labelledby={`${id}-period`} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {deliveryPeriods.map((d) => (
                  <label key={d.id} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border text-[0.9375rem] font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ember ${period === d.id ? "border-charcoal bg-charcoal text-cream" : "border-charcoal/15 bg-white"}`}>
                    <input type="radio" name="deliveryPeriod" value={d.id} checked={period === d.id} onChange={() => setPeriod(d.id)} className="sr-only" />
                    {d.label}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-stone">We&rsquo;ll contact you to arrange a delivery time within your chosen month.</p>
              {err("deliveryPeriod")}
            </div>
          ) : (
            <p className="text-sm text-stone">Deliveries: April, May, June, July and August 2027. We&rsquo;ll contact you to arrange each one.</p>
          )}
        </Step>

        <Step n={2} title="Delivery address">
          <div>
            <label htmlFor={`${id}-address`} className="mb-1.5 block font-semibold">Street address</label>
            <input id={`${id}-address`} name="address" autoComplete="street-address" placeholder="12 Example Road" className={field} aria-invalid={Boolean(errors.address)} required />
            {err("address")}
          </div>
          <div className="grid grid-cols-[1fr_8rem] gap-3">
            <div>
              <label htmlFor={`${id}-suburb`} className="mb-1.5 block font-semibold">Suburb</label>
              <select
                id={`${id}-suburb`}
                name="suburb"
                value={suburb}
                onChange={(e) => {
                  setSuburb(e.target.value);
                  const a = approvedAreas.find((x) => x.suburb === e.target.value);
                  if (a) setPostcode(a.postcode);
                }}
                className={field}
                aria-invalid={Boolean(errors.suburb)}
                required
              >
                <option value="">Choose your suburb</option>
                {approvedAreas.map((a) => (
                  <option key={a.suburb} value={a.suburb}>{a.suburb}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-postcode`} className="mb-1.5 block font-semibold">Postcode</label>
              <input id={`${id}-postcode`} name="postcode" inputMode="numeric" maxLength={4} value={postcode} onChange={(e) => setPostcode(e.target.value.replace(/\D/g, ""))} className={field} aria-invalid={Boolean(errors.postcode || postcodeMismatch)} required />
            </div>
          </div>
          {postcodeMismatch && <p className="text-sm font-semibold text-red-700">{suburb}&rsquo;s postcode is {area!.postcode}.</p>}
          {area && !postcodeMismatch && (
            <p className="flex items-center gap-2 text-sm font-semibold text-gum">
              <Check className="size-4" aria-hidden /> We deliver to {area.suburb}. Delivery is free.
            </p>
          )}
          {err("suburb")}
          {err("postcode")}
          <p className="text-sm text-stone">
            Not listed? We don&rsquo;t deliver there yet. <Link href="/#delivery" className="underline underline-offset-2">See our delivery areas</Link>.
          </p>
          <div>
            <label htmlFor={`${id}-access`} className="mb-1.5 block font-semibold">
              Access instructions <span className="font-normal text-stone">(optional)</span>
            </label>
            <textarea id={`${id}-access`} name="accessNotes" rows={3} maxLength={500} placeholder="Where should we drop the wood? Gates, dogs, steep driveway..." className={`${field} py-3`} />
          </div>
        </Step>

        <Step n={3} title="Your details">
          <div>
            <label htmlFor={`${id}-name`} className="mb-1.5 block font-semibold">Name</label>
            <input id={`${id}-name`} name="name" autoComplete="name" className={field} aria-invalid={Boolean(errors.name)} required />
            {err("name")}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-email`} className="mb-1.5 block font-semibold">Email</label>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} aria-invalid={Boolean(errors.email)} required />
              {err("email")}
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className="mb-1.5 block font-semibold">Phone</label>
              <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={Boolean(errors.phone)} required />
              {err("phone")}
            </div>
          </div>
        </Step>
      </div>

      <aside className="lg:col-span-5">
        <div className="rounded-2xl bg-charcoal p-6 text-cream sm:p-8 lg:sticky lg:top-28">
          <p className="eyebrow text-gum-light">Order summary</p>
          <p className="mt-3 text-2xl font-bold tracking-tight">{q.title}</p>
          <p className="mt-1 text-cream/70">
            {purchase === "subscription" ? `${q.product.m3} m³ of premium seasoned red gum each month, April to August 2027` : `${q.product.m3} m³ of premium seasoned red gum${periodName ? `, delivered ${periodName}` : ""}`}
          </p>

          <dl className="mt-6 space-y-2 border-t border-cream/15 pt-5 tabular-nums">
            {purchase === "one-off" ? (
              <>
                {q.earlyBird && (
                  <div className="flex justify-between text-cream/70">
                    <dt>Standard price</dt>
                    <dd><s>{formatPrice(q.standardTotal)}</s></dd>
                  </div>
                )}
                {q.earlyBird && (
                  <div className="flex justify-between text-gum-light">
                    <dt>Early bird saving</dt>
                    <dd>−{formatPrice(q.saving)}</dd>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex justify-between">
                  <dt>Per delivery</dt>
                  <dd>{formatPrice(q.perDelivery)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Deliveries</dt>
                  <dd>{q.deliveries}</dd>
                </div>
                <div className="flex justify-between text-gum-light">
                  <dt>Saving vs one-off</dt>
                  <dd>{formatPrice(q.saving)}</dd>
                </div>
              </>
            )}
            <div className="flex justify-between">
              <dt className="flex items-center gap-2"><Truck className="size-4 text-ember" aria-hidden /> Delivery</dt>
              <dd className="font-bold text-gum-light">FREE</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-cream/15 pt-4">
              <dt className="font-semibold">{purchase === "subscription" ? "Season total" : "Total"}</dt>
              <dd className="text-4xl font-extrabold tracking-tight">{formatPrice(q.total)}</dd>
            </div>
            <div className="flex justify-between text-sm text-cream/60">
              <dt>Includes GST of</dt>
              <dd>{formatPrice(q.gst)}</dd>
            </div>
          </dl>

          <label className="mt-6 flex cursor-pointer gap-3 rounded-xl bg-cream/[0.06] p-4 text-[0.9375rem] leading-snug">
            {purchase === "one-off" ? (
              <>
                <input type="checkbox" name="payNowAck" className="mt-0.5 size-5 shrink-0 accent-ember-action" required />
                <span>
                  I understand I&rsquo;m paying <strong>{formatPrice(q.total)}</strong> now, in full, and my firewood will be delivered in{" "}
                  {periodName ?? "my chosen month of winter 2027"}.
                </span>
              </>
            ) : (
              <>
                <input type="checkbox" name="termsAck" className="mt-0.5 size-5 shrink-0 accent-ember-action" required />
                <span>
                  I understand this is a five-month subscription: {formatPrice(q.perDelivery)} a month for {subscription.deliveries} deliveries
                  (April to August 2027, {formatPrice(q.total)} in total). My card is saved securely by Stripe and charged once a month from 1 April 2027.
                  It ends after August and won&rsquo;t renew.
                </span>
              </>
            )}
          </label>
          {err(purchase === "one-off" ? "payNowAck" : "termsAck")}

          {state.status === "error" && !edited && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">{state.message}</p>}
          {state.status === "price_changed" && <p role="alert" className="mt-4 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">{state.message}</p>}

          <button type="submit" disabled={!canSubmit || pending || state.status === "redirect"} className="btn-primary mt-5 min-h-14 w-full text-base disabled:cursor-not-allowed disabled:bg-cream/15 disabled:text-cream/60">
            <Lock className="size-4" aria-hidden />
            {!canSubmit
              ? purchase === "subscription" && props.enabled
                ? "Subscriptions open soon"
                : "Online ordering opens soon"
              : pending || state.status === "redirect"
                ? "Opening secure checkout..."
                : purchase === "subscription"
                  ? "Continue to secure checkout"
                  : `Pay ${formatPrice(q.total)} securely`}
          </button>
          <p className="mt-4 text-center text-xs leading-relaxed text-cream/60">
            Secure payment by Stripe. We never see or store your card details. <Link href={routes.privacy} className="underline">Privacy</Link>
          </p>
        </div>
      </aside>
    </form>
  );
}
