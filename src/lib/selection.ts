import { formatPrice, gumClub, oneOff, weeklyPlans } from "@/config/business";

export type Selection = { name: string; detail: string };

/** Resolves an order entry-point `?select=` value against central config. */
export function resolveSelection(id: string | undefined): Selection | null {
  if (!id) return null;
  if (id === oneOff.id) {
    return { name: oneOff.name, detail: `${formatPrice(oneOff.pricePerCubicMetre)} per ${oneOff.unit}` };
  }
  if (id === "gum-club") {
    return { name: gumClub.name, detail: `${formatPrice(gumClub.deliveryFee)} standard delivery and monthly winter draw entry` };
  }
  const plan = weeklyPlans.find((p) => p.id === id);
  if (plan) {
    return {
      name: `${plan.name} weekly plan`,
      detail: `${plan.kgPerWeek} kg per week, ${formatPrice(plan.weeklyPrice)} per week including Gum Club membership`,
    };
  }
  return null;
}
