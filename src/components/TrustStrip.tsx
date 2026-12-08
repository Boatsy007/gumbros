import { CalendarCheck, Flame, MapPin, Wallet } from "lucide-react";
import { business, formatPrice, lowestPrice, season } from "@/config/business";

export function TrustStrip() {
  const items = [
    { icon: MapPin, text: `Local to ${business.baseTown}, Gippsland` },
    { icon: Flame, text: "Premium seasoned red gum" },
    { icon: CalendarCheck, text: `Deliveries start ${season.firstDeliveries}` },
    { icon: Wallet, text: `From ${formatPrice(lowestPrice)} a delivery. Cancel anytime.` },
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
