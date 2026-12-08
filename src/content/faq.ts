import { approvedAreas, formatPrice, gumClub, oneOff, weeklyPlans } from "@/config/business";

const minKg = Math.min(...weeklyPlans.map((p) => p.kgPerWeek));
const maxKg = Math.max(...weeklyPlans.map((p) => p.kgPerWeek));
const areaList = approvedAreas.map((a) => a.suburb).join(", ");

/** Plain-text answers (also used for FAQPage structured data). */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What type of firewood do you sell?",
    a: "Premium seasoned Australian red gum. It's a dense hardwood, valued for long, hot burns and a good bed of coals.",
  },
  {
    q: "What is a loose cubic metre?",
    a: `A loose cubic metre is a cubic metre of split firewood measured as it falls, loosely thrown rather than neatly stacked. Loose wood has more air gaps, so it holds less wood than a stacked cubic metre. One-off deliveries are ${formatPrice(oneOff.pricePerCubicMetre)} per ${oneOff.unit}.`,
  },
  {
    q: "How much firewood do I need?",
    a: `It depends on your heater, the size and insulation of your home, and how often you light the fire. Weekly plans range from ${minKg} kg to ${maxKg} kg a week, so you can choose the amount that suits how you use your fire.`,
  },
  {
    q: "How do weekly firewood plans work?",
    a: "Choose a plan by weight and we'll deliver that much red gum on a regular schedule. Each weekly price includes the firewood, scheduled delivery and Gum Club membership. Online sign-up for weekly plans is launching soon.",
  },
  {
    q: "What is included in Gum Club membership?",
    a: `${gumClub.name} gets you members-only deals and discounts, free delivery on weekly plans and one-off loads within eligible service areas, and entry into our monthly draw every month of winter, subject to the promotional terms. It's free to join. Membership is included in every weekly plan, or you can [join on its own](${gumClub.joinPath}).`,
  },
  {
    q: "Where do you deliver?",
    a: `We currently deliver to ${areaList}. More surrounding areas will be added as they're approved. Use the checker above to see if we deliver to your place.`,
  },
  {
    q: "Can I order without a membership?",
    a: "Yes. One-off deliveries don't require Gum Club membership. If you choose a weekly plan, membership is included at no extra cost.",
  },
  {
    q: "How do I manage my subscription?",
    a: "We're building an online account where you'll manage your weekly plan. Full details will be published before weekly plans open.",
  },
];
