import { Flame, MapPin, Truck, Wallet } from "lucide-react";
import { business, formatPrice, lowestWeeklyPrice } from "@/config/business";

export function TrustStrip() {
  const items = [
    { icon: MapPin, text: `Local to ${business.baseTown}, Gippsland` },
    { icon: Flame, text: "Premium seasoned red gum" },
    { icon: Truck, text: "Delivering across Central Gippsland" },
    { icon: Wallet, text: `Weekly plans from ${formatPrice(lowestWeeklyPrice)}` },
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
