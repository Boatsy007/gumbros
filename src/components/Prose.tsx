import Link from "next/link";
import { Fragment } from "react";
import { formatPrice, lowestPrice, products, subscription, subscriptionTotal } from "@/config/business";

/** Price tokens resolved from central config, so articles never go stale. */
const one = products[0]!;
const tokens: Record<string, string> = {
  lowestPrice: formatPrice(lowestPrice),
  subPrice: formatPrice(one.subscriptionPrice),
  subSeason: formatPrice(subscriptionTotal(one)),
};
/** "{{planList}}": every product with its one-off and subscription price. */
const planList = products.map(
  (p) =>
    `${p.name}: ${formatPrice(p.price)} one-off, or ${formatPrice(p.subscriptionPrice)} a month on the winter subscription (${subscription.deliveries} deliveries, ${formatPrice(subscriptionTotal(p))} for the season). Free delivery either way.`,
);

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
