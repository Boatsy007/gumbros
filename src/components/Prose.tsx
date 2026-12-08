import Link from "next/link";
import { Fragment } from "react";
import { formatPrice, gumClub, lowestWeeklyPrice, oneOff, weeklyPlans } from "@/config/business";

/** Price tokens resolved from central config, so articles never go stale. */
const tokens: Record<string, string> = {
  oneOffPrice: formatPrice(oneOff.pricePerCubicMetre),
  lowestWeekly: formatPrice(lowestWeeklyPrice),
  clubDelivery: gumClub.deliveryFee === 0 ? "free delivery on weekly and one-off orders" : `${formatPrice(gumClub.deliveryFee)} delivery`,
  lightKg: String(Math.min(...weeklyPlans.map((p) => p.kgPerWeek))),
  maxKg: String(Math.max(...weeklyPlans.map((p) => p.kgPerWeek))),
};
const planList = weeklyPlans.map((p) => `${p.name}: ${p.kgPerWeek} kg a week for ${formatPrice(p.weeklyPrice)}. ${p.tagline}`);

export const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => tokens[k] ?? `{{${k}}}`);

/** Renders text with [label](/href) links. */
export function RichText({ children }: { children: string }) {
  const text = fill(children);
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        return (
          <Link key={i} href={m[2]!} className="font-semibold text-ember-deep underline decoration-ember/40 underline-offset-4 hover:decoration-ember">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

export function ProseBlock({ block }: { block: string | string[] }) {
  const list = block === "{{planList}}" ? planList : Array.isArray(block) ? block : null;
  if (list) {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-ember">
        {list.map((li) => (
          <li key={li}><RichText>{li}</RichText></li>
        ))}
      </ul>
    );
  }
  return <p><RichText>{block as string}</RichText></p>;
}

/** Plain-text version (for meta/structured data). */
export const plainText = (s: string) => fill(s).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
