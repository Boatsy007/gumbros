"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { joinGumClub, type JoinResult } from "@/app/gum-club/actions";
import { approvedAreas, gumClub } from "@/config/business";
import { routes } from "@/config/site";

const field =
  "min-h-13 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal placeholder:text-stone/70 focus:border-charcoal focus:outline-none";

export function JoinGumClub({ enabled }: { enabled: boolean }) {
  const [result, setResult] = useState<JoinResult | null>(null);
  const [pending, startTransition] = useTransition();
  const [startedAt] = useState(() => Date.now());
  const doneRef = useRef<HTMLHeadingElement>(null);
  const ids = { name: useId(), email: useId(), phone: useId(), suburb: useId(), consent: useId() };

  useEffect(() => {
    if (result?.ok) doneRef.current?.focus();
  }, [result]);

  if (result?.ok) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-gum" aria-hidden />
        <h2 ref={doneRef} tabIndex={-1} className="mt-4 text-3xl font-extrabold tracking-tight focus:outline-none">Welcome to {gumClub.name}.</h2>
        <p className="mt-3 text-stone">We&rsquo;ll be in touch by email to confirm your membership.</p>
        <Link href={routes.book} className="btn-primary mt-6">Choose your weekly plan</Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(async () => setResult(await joinGumClub(fd)));
      }}
      className="rounded-2xl bg-white p-6 sm:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight">Join {gumClub.name}</h2>
      <p className="mt-1 text-stone">Free to join. Takes 30 seconds.</p>
      <fieldset disabled={!enabled || pending} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={ids.name} className="mb-2 block text-sm font-semibold">Full name</label>
          <input id={ids.name} name="name" autoComplete="name" required className={field} />
        </div>
        <div>
          <label htmlFor={ids.email} className="mb-2 block text-sm font-semibold">Email</label>
          <input id={ids.email} name="email" type="email" autoComplete="email" required className={field} />
        </div>
        <div>
          <label htmlFor={ids.phone} className="mb-2 block text-sm font-semibold">
            Mobile <span className="font-normal text-stone">(optional)</span>
          </label>
          <input id={ids.phone} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={ids.suburb} className="mb-2 block text-sm font-semibold">Suburb</label>
          <input id={ids.suburb} name="suburb" list="gum-club-suburbs" autoComplete="address-level2" placeholder="e.g. Traralgon" required className={field} />
          <datalist id="gum-club-suburbs">
            {approvedAreas.map((a) => <option key={a.suburb} value={a.suburb} />)}
          </datalist>
        </div>
        <label htmlFor={ids.consent} className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-snug sm:col-span-2">
          <input id={ids.consent} name="consent" value="yes" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-[var(--color-ember-action)]" />
          <span>
            Send me {gumClub.name} deals and news by email{" "}
            <span className="text-stone">(and SMS if I&rsquo;ve given a mobile). Unsubscribe any time.</span>
          </span>
        </label>
        <div aria-hidden className="hidden">
          <input name="company" tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="t" value={startedAt} />
        </div>
      </fieldset>

      {result && !result.ok && (
        <p role="alert" className="mt-5 rounded-lg bg-ember/10 px-4 py-3 text-sm text-ink">{result.error}</p>
      )}

      {enabled ? (
        <button type="submit" disabled={pending} className="btn-primary mt-6 min-h-14 w-full text-base disabled:opacity-60">
          {pending ? "Joining…" : "Join free"}
        </button>
      ) : (
        <p className="mt-6 rounded-xl bg-sand p-4 text-center font-semibold text-ink">Sign-ups open very soon.</p>
      )}
      <p className="mt-4 text-center text-xs leading-relaxed text-stone">
        See our <Link href={routes.privacy} className="underline underline-offset-2">privacy policy</Link> and{" "}
        <Link href={routes.giveawayTerms} className="underline underline-offset-2">draw terms</Link>.
      </p>
    </form>
  );
}
