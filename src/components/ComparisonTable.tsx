import { business, formatPrice, gumClub, lowestWeeklyPrice, oneOff, approvedAreas, weeklyPlans } from "@/config/business";
import { competitors, type Competitor } from "@/content/competitors";

const np = "Not published";
const gumbros = {
  name: business.name,
  base: business.baseTown,
  smallestRedGumDelivery: `1 ${oneOff.unit}`,
  redGumPrice: `${formatPrice(oneOff.pricePerCubicMetre)} per ${oneOff.unit}, including GST`,
  delivery: `Confirmed when you book. ${formatPrice(gumClub.deliveryFee)} for Gum Club members.`,
  weeklyPlans: `Yes: ${Math.min(...weeklyPlans.map((p) => p.kgPerWeek))}–${Math.max(...weeklyPlans.map((p) => p.kgPerWeek))} kg a week, from ${formatPrice(lowestWeeklyPrice)}`,
  onlineOrdering: "Yes, book online and see your price first",
  areas: `${approvedAreas.length} Central Gippsland towns`,
};

type Row = { label: string; key: keyof typeof gumbros & keyof Competitor };
const rows: Row[] = [
  { label: "Based in", key: "base" },
  { label: "Red gum price", key: "redGumPrice" },
  { label: "Smallest red gum delivery", key: "smallestRedGumDelivery" },
  { label: "Delivery cost", key: "delivery" },
  { label: "Weekly plans", key: "weeklyPlans" },
  { label: "Online ordering", key: "onlineOrdering" },
];

export function ComparisonTable({ only, compact = false }: { only?: string[]; compact?: boolean }) {
  const list = only ? competitors.filter((c) => only.includes(c.slug)) : competitors;
  const shown = compact ? rows.filter((r) => r.key !== "base") : rows;
  const cards = [{ ...gumbros, slug: "gumbros", featured: true }, ...list.map((c) => ({ ...c, featured: false }))];
  return (
    <>
    <div className="grid gap-4 md:hidden">
      {cards.map((c) => (
        <section key={c.slug} aria-label={c.name} className={`rounded-2xl p-5 ${c.featured ? "bg-charcoal text-cream" : "bg-white text-ink"}`}>
          <h3 className="text-lg font-bold">{c.name}</h3>
          <dl className="mt-3 divide-y divide-current/10 text-[0.9375rem]">
            {shown.map((r) => (
              <div key={r.key} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5">
                <dt className={`text-sm ${c.featured ? "text-cream/60" : "text-stone"}`}>{r.label}</dt>
                <dd className={c[r.key] ? (c.featured ? "font-semibold" : "") : "italic text-stone"}>{c[r.key] ?? np}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
    <div className="hidden md:block">
      <table className="w-full border-collapse text-left text-[0.9375rem]">
        <caption className="sr-only">How {business.name} compares with other firewood suppliers</caption>
        <thead>
          <tr>
            <th scope="col" className="w-40 py-3 pr-4 align-bottom text-sm font-semibold text-stone"><span className="sr-only">Feature</span></th>
            <th scope="col" className="rounded-t-xl bg-charcoal px-4 py-3 align-bottom font-bold text-cream">{business.name}</th>
            {list.map((c) => <th key={c.slug} scope="col" className="px-4 py-3 align-bottom font-bold">{c.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {shown.map((r, i) => (
            <tr key={r.key} className="border-t border-charcoal/10">
              <th scope="row" className="py-4 pr-4 align-top text-sm font-semibold text-stone">{r.label}</th>
              <td className={`bg-charcoal px-4 py-4 align-top font-semibold text-cream ${i === shown.length - 1 ? "rounded-b-xl" : ""}`}>{gumbros[r.key]}</td>
              {list.map((c) => (
                <td key={c.slug} className={`px-4 py-4 align-top ${c[r.key] ? "text-ink" : "text-stone italic"}`}>{c[r.key] ?? np}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

export function ComparisonSources({ only }: { only?: string[] }) {
  const list = (only ? competitors.filter((c) => only.includes(c.slug)) : competitors).flatMap((c) => c.sources);
  if (!list.length) return null;
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-stone">
      {list.map((s) => (
        <li key={s.url}><a href={s.url} rel="nofollow noopener" target="_blank" className="underline underline-offset-2 hover:text-charcoal">{s.label}</a></li>
      ))}
    </ul>
  );
}
