import { formatPrice, oneOff, weeklyPlans } from "@/config/business";

export type BookingChoice =
  | { kind: "one-off"; quantity: number }
  | { kind: "weekly"; planId: string };

export type Quote = {
  title: string;
  detail: string;
  amount: number;
  cadence: "once" | "week";
  deliveryNote: string;
};

/** Single source of truth for booking prices — used by the form and re-checked on the server. */
export function quote(choice: BookingChoice): Quote | null {
  if (choice.kind === "one-off") {
    if (!(oneOff.quantities as readonly number[]).includes(choice.quantity)) return null;
    return {
      title: `${choice.quantity} ${oneOff.unit}${choice.quantity > 1 ? "s" : ""} of red gum`,
      detail: `${formatPrice(oneOff.pricePerCubicMetre)} per ${oneOff.unit}`,
      amount: choice.quantity * oneOff.pricePerCubicMetre,
      cadence: "once",
      deliveryNote: "Delivery cost confirmed with your booking. Gum Club members pay $5.",
    };
  }
  const plan = weeklyPlans.find((p) => p.id === choice.planId);
  if (!plan) return null;
  return {
    title: `${plan.name} weekly plan`,
    detail: `${plan.kgPerWeek} kg of red gum per week`,
    amount: plan.weeklyPrice,
    cadence: "week",
    deliveryNote: "Scheduled delivery and Gum Club membership included.",
  };
}

/** Maps a homepage `?select=` value to a starting choice. */
export function choiceFromSelect(select: string | undefined): BookingChoice {
  if (select && weeklyPlans.some((p) => p.id === select)) return { kind: "weekly", planId: select };
  if (select === "gum-club" || select === "weekly") return { kind: "weekly", planId: weeklyPlans[1]?.id ?? "" };
  return { kind: "one-off", quantity: oneOff.quantities[0] };
}
