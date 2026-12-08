import { approvedAreas, earlyBird, formatPrice, gumClub, products, subscription, subscriptionTotal } from "@/config/business";

const areaList = approvedAreas.map((a) => a.suburb).join(", ");
const priceList = products.map((p) => `${p.name.toLowerCase()} ${formatPrice(p.price)}`).join(", ");
const subList = products.map((p) => `${p.m3} m³ ${formatPrice(p.subscriptionPrice)} a month (${formatPrice(subscriptionTotal(p))} for the season)`).join(", ");

/** Plain-text answers (also used for FAQPage structured data). Links use [text](/path). */
export const faqs: { q: string; a: string }[] = [
  {
    q: "How much does firewood cost?",
    a: `Premium seasoned red gum is sold by the cubic metre: ${priceList}. Every price includes GST and free delivery within our delivery areas.`,
  },
  {
    q: "Is delivery really free?",
    a: "Yes. Delivery is free on every order and every subscription delivery, anywhere in our delivery areas. There are no hidden delivery fees.",
  },
  {
    q: "What is the early bird offer?",
    a: `Order a one-off delivery early and save $50: ${products.map((p) => `${formatPrice(p.earlyBirdPrice)} instead of ${formatPrice(p.price)} for ${p.m3} m³`).join(", ")}. It's limited to our first ${earlyBird.cap} paid early bird orders and closes automatically once they're gone. You pay in full at checkout for delivery in the winter 2027 month you choose. Early bird pricing is for one-off orders only and can't be combined with the subscription.`,
  },
  {
    q: "How does the monthly winter subscription work?",
    a: `You get one delivery a month in April, May, June, July and August 2027: five deliveries in total. Each delivery is $30 less than our one-off price: ${subList}. That's $150 saved across the season, and delivery is always free.`,
  },
  {
    q: "Does the subscription keep going after winter?",
    a: `No. It's a five-month winter subscription that ends after the ${subscription.lastMonth} delivery. It never renews for another winter without your consent.`,
  },
  {
    q: "Can I buy without subscribing?",
    a: "Yes. One-off orders of 1, 2 or 3 cubic metres are available to everyone, no subscription needed.",
  },
  {
    q: "When will my firewood be delivered?",
    a: "One-off orders are delivered in the winter 2027 month you choose at checkout, between April and August. Subscription deliveries happen once a month from April to August. We'll contact you to arrange a time.",
  },
  {
    q: "What type of firewood do you sell?",
    a: "Premium seasoned Australian red gum. It's a dense hardwood, valued for long, hot burns and a good bed of coals.",
  },
  {
    q: "How much firewood do I need?",
    a: "It depends on your heater, the size and insulation of your home, and how often you light the fire. If you're unsure, start with a one-off order, see how long it lasts, then top up or switch to monthly deliveries. Our guide on [how much firewood you need](/blog/how-much-firewood-do-i-need) has more.",
  },
  {
    q: "How do I pay?",
    a: "Online, by card, through Stripe's secure checkout. You see the full price, including GST and free delivery, before you pay. We never see or store your card details.",
  },
  {
    q: "Where do you deliver?",
    a: `We currently deliver to ${areaList}. More surrounding areas will be added as they're approved. Use the checker above to see if we deliver to your place.`,
  },
  {
    q: "What is the Gum Club?",
    a: `${gumClub.name} is our free mailing list for members-only deals and discounts on red gum firewood, plus firewood news and winter tips. Anyone can [join free](${gumClub.joinPath}), and you don't need to be a member to order. Unsubscribe any time.`,
  },
];
