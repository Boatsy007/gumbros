import { approvedAreas, formatPrice, gumClub, lowestPrice, season, weeklyPlans } from "@/config/business";

const minKg = Math.min(...weeklyPlans.map((p) => p.kg));
const maxKg = Math.max(...weeklyPlans.map((p) => p.kg));
const areaList = approvedAreas.map((a) => a.suburb).join(", ");

/** Plain-text answers (also used for FAQPage structured data). */
export const faqs: { q: string; a: string }[] = [
  {
    q: "When do deliveries start?",
    a: `Deliveries start in ${season.firstDeliveries}, ready for winter. Sign up now and your spot is locked in, with guaranteed delivery from ${season.firstDeliveries}.`,
  },
  {
    q: "Are delivery spots limited?",
    a: "Yes. Each delivery run only fits so many homes, so spots go to whoever signs up first. Signing up early is the best way to make sure you're on the run before winter.",
  },
  {
    q: "How often can I get a delivery?",
    a: "Weekly, fortnightly or monthly. You choose when you sign up, and you can change it later if you're burning more or less than you expected.",
  },
  {
    q: "Can I cancel?",
    a: "Yes, cancel anytime. There's no lock-in contract.",
  },
  {
    q: "What type of firewood do you sell?",
    a: "Premium seasoned Australian red gum. It's a dense hardwood, valued for long, hot burns and a good bed of coals.",
  },
  {
    q: "Can I buy a one-off load?",
    a: `No. We only deliver on plans, from ${formatPrice(lowestPrice)} a delivery. You get a steady supply of red gum without needing room for a giant woodpile.`,
  },
  {
    q: "How much firewood do I need?",
    a: `It depends on your heater, the size and insulation of your home, and how often you light the fire. Plans range from ${minKg} kg to ${maxKg} kg per delivery, delivered weekly, fortnightly or monthly, so you can match it to how you use your fire.`,
  },
  {
    q: "How do the firewood plans work?",
    a: "Choose a plan by weight and how often you want it, and we'll deliver that much red gum on a regular schedule. Each price is per delivery and includes the firewood, free delivery and Gum Club membership. Nothing is charged when you sign up. We'll confirm your spot and your first delivery before anything is charged.",
  },
  {
    q: "What is included in Gum Club membership?",
    a: `${gumClub.name} is our free mailing list for members-only deals and discounts on red gum firewood, plus firewood news and winter tips. Membership is included in every plan, or you can [join free on its own](${gumClub.joinPath}). Unsubscribe any time.`,
  },
  {
    q: "Where do you deliver?",
    a: `We currently deliver to ${areaList}. More surrounding areas will be added as they're approved. Use the checker above to see if we deliver to your place.`,
  },
  {
    q: "Do I need to join the Gum Club to order?",
    a: "No. Every plan includes Gum Club membership automatically, at no extra cost.",
  },
  {
    q: "How do I manage my subscription?",
    a: "Get in touch to change your plan, change how often you get deliveries, or cancel. We're also building an online account where you'll be able to manage it yourself.",
  },
];
