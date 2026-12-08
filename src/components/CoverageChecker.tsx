"use client";

import { useId, useState } from "react";
import { checkCoverage, type CoverageResult } from "@/lib/coverage";

const joinNames = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export function CoverageChecker() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<CoverageResult | null>(null);
  const inputId = useId();
  const hintId = useId();

  return (
    <div>
      <form
        role="search"
        aria-label="Check delivery availability"
        onSubmit={(e) => {
          e.preventDefault();
          setResult(checkCoverage(value));
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor={inputId} className="sr-only">
          Suburb or postcode
        </label>
        <input
          id={inputId}
          type="text"
          inputMode="text"
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Suburb or postcode"
          aria-describedby={hintId}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (result) setResult(null);
          }}
          className="min-h-14 w-full rounded-full border border-charcoal/20 bg-white px-6 text-lg text-charcoal placeholder:text-stone/80 focus:border-charcoal focus:outline-none sm:flex-1"
        />
        <button type="submit" className="btn-dark min-h-14 px-8 text-base">
          Check
        </button>
      </form>
      <p id={hintId} className="mt-3 px-1 text-sm text-stone">
        For example, Traralgon or 3860. Nothing you type here is stored or sent anywhere.
      </p>

      <div aria-live="polite" className="mt-8 min-h-16">
        {result?.status === "covered" && (
          <p className="text-xl leading-snug font-semibold text-charcoal">
            <span className="text-gum">Yes, we deliver to </span>
            {joinNames(result.matches.map((m) => m.suburb))}.
            {result.via === "postcode" && (
              <span className="mt-1 block text-base font-normal text-stone">
                Other suburbs in that postcode may not be covered yet, so check yours by name.
              </span>
            )}
          </p>
        )}
        {result?.status === "unconfirmed" && (
          <p className="text-lg leading-snug text-ink">
            We can&rsquo;t confirm delivery to <strong className="font-semibold">{result.query}</strong> yet. We&rsquo;re
            approving more areas around Gippsland, so check back soon.
          </p>
        )}
        {result?.status === "invalid" && (
          <p className="text-lg text-ink">Australian postcodes have four digits. Try again, or enter your suburb.</p>
        )}
        {result?.status === "empty" && <p className="text-lg text-ink">Enter your suburb or postcode to check.</p>}
      </div>
    </div>
  );
}
