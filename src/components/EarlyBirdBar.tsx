"use client";

import Link from "next/link";
import { earlyBird, season } from "@/config/business";
import { orderHref } from "@/config/site";
import { useEarlyBird } from "./useEarlyBird";

/** Site-wide announcement. Switches to standard messaging the moment the early bird closes. */
export function EarlyBirdBar() {
  const eb = useEarlyBird();
  const on = eb.enabled && eb.open;
  return (
    <div className="bg-charcoal text-cream">
      <p className="container-x flex min-h-10 items-center justify-center gap-x-3 py-2 text-center text-[0.8125rem] font-bold tracking-wide uppercase sm:text-sm">
        {on ? (
          <span>
            <span className="text-ember">
              <span className="hidden sm:inline">{season.name} early bird sale:</span>
              <span className="sm:hidden">Early bird:</span>
            </span>{" "}
            save $50<span className="hidden sm:inline"> on your firewood</span>.{" "}
            <span className="whitespace-nowrap">First {earlyBird.cap} orders only.</span>
            {eb.live && eb.remaining !== undefined && (
              <span className="ml-2 whitespace-nowrap text-gum-light">{eb.remaining} left</span>
            )}
          </span>
        ) : (
          <span>
            <span className="text-ember">{season.name} firewood.</span> Free delivery. One-off or monthly.
          </span>
        )}
        <Link href={orderHref()} className="shrink-0 underline underline-offset-4 hover:text-white">
          Order now
        </Link>
      </p>
    </div>
  );
}
