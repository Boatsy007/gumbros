import { CalendarCheck, Flame, MousePointerClick, Truck } from "lucide-react";

export function TrustStrip() {
  const items = [
    { icon: Flame, text: "Premium seasoned red gum" },
    { icon: Truck, text: "FREE delivery. No hidden fees." },
    { icon: MousePointerClick, text: "Order online in minutes" },
    { icon: CalendarCheck, text: "One-off or monthly winter deliveries" },
  ];

  return (
    <section aria-label="Why Gippsland Firewood" className="border-b border-charcoal/8 bg-white">
      <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-4 py-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-[0.9375rem] font-semibold text-ink">
            <Icon className="size-5 shrink-0 text-ember" strokeWidth={2} aria-hidden />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
