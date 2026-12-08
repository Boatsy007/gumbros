import { defaultFrequency, frequencies, plans, type FrequencyId } from "@/config/business";

/** A subscription: a plan (amount and price per delivery) and how often it's delivered. */
export type BookingChoice = { planId: string; frequency: FrequencyId };

export type Quote = {
  title: string;
  detail: string;
  /** Price per delivery, AUD incl. GST. */
  amount: number;
  frequencyLabel: string;
  every: string;
  deliveryNote: string;
};

export const isFrequency = (v: string): v is FrequencyId => frequencies.some((f) => f.id === v);

/** Single source of truth for booking prices — used by the form and re-checked on the server. */
export function quote(choice: BookingChoice): Quote | null {
  const plan = plans.find((p) => p.id === choice.planId);
  const freq = frequencies.find((f) => f.id === choice.frequency);
  if (!plan || !freq) return null;
  return {
    title: `${plan.name}, ${freq.label.toLowerCase()}`,
    detail: `${plan.kg} kg of red gum ${freq.adverb}`,
    amount: plan.price,
    frequencyLabel: freq.label,
    every: freq.every,
    deliveryNote: "Free delivery and Gum Club membership included. Cancel anytime.",
  };
}

/** Maps `?select=` (plan id) and `?every=` (frequency) to a starting choice. */
export function choiceFromSelect(select: string | undefined, every?: string): BookingChoice {
  const planId = select && plans.some((p) => p.id === select) ? select : (plans[1]?.id ?? plans[0]!.id);
  return { planId, frequency: every && isFrequency(every) ? every : defaultFrequency };
}
