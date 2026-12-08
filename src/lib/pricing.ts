import { weeklyPlans } from "@/config/business";

/** Weekly plans are the only product. */
export type BookingChoice = { planId: string };

export type Quote = {
  title: string;
  detail: string;
  amount: number;
  deliveryNote: string;
};

/** Single source of truth for booking prices — used by the form and re-checked on the server. */
export function quote(choice: BookingChoice): Quote | null {
  const plan = weeklyPlans.find((p) => p.id === choice.planId);
  if (!plan) return null;
  return {
    title: `${plan.name} weekly plan`,
    detail: `${plan.kgPerWeek} kg of red gum per week`,
    amount: plan.weeklyPrice,
    deliveryNote: "Free weekly delivery and Gum Club membership included.",
  };
}

/** Maps a `?select=` plan id to a starting choice. Defaults to the most popular plan. */
export function choiceFromSelect(select: string | undefined): BookingChoice {
  if (select && weeklyPlans.some((p) => p.id === select)) return { planId: select };
  return { planId: weeklyPlans[1]?.id ?? weeklyPlans[0]!.id };
}
