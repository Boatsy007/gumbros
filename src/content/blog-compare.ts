/**
 * Competitor comparison articles. Every fact about another business must match
 * src/content/competitors.ts and its sources. Re-check and update `updated` before
 * each winter. "{{comparison}}" / "{{comparison:slug}}" renders the comparison table.
 */
import type { Article } from "./blog";

export const comparisonArticles: Article[] = [
  {
    slug: "gippsland-firewood-vs-rosedale-firewood",
    title: "Gippsland Firewood vs Rosedale Firewood: which suits your home?",
    description:
      "Comparing Gippsland Firewood's weekly red gum subscription with Rosedale Firewood's truckloads: order size, price, delivery, payment and storage, using each business's published details.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 4,
    intro: [
      "Rosedale Firewood and Gippsland Firewood both sell red gum in Central Gippsland, but in completely different ways. Rosedale sells by the truckload from its yard on the Princes Highway. We deliver a set weight of red gum every week on a subscription. Here's the honest comparison.",
    ],
    sections: [
      { heading: "Side by side", body: ["{{comparison:rosedale-firewood}}"] },
      {
        heading: "Truckload vs weekly",
        body: [
          "Rosedale's red gum is listed at $2,700 for a truck with a 10.75 m³ bin, with delivery included up to 75 km from Rosedale and $3 per kilometre after that, or $1,020 for a little truck plus $3 per kilometre. Their site says deliveries are a minimum of a quarter truck.",
          "Gippsland Firewood works differently: you choose a weekly plan by weight, from {{lightKg}} kg to {{maxKg}} kg, starting at {{lowestWeekly}} a week, and we deliver it every week for free.",
          "Because one is sold by volume up front and the other by weight each week, the prices don't compare directly. The real question is how you'd rather buy.",
        ],
      },
      {
        heading: "Storage and cash flow",
        body: [
          "A full truck is a lot of wood to store, stack and keep dry, and it's paid for up front. A weekly plan means you only need room for a week's worth, and the cost is spread across the season.",
          "{{planList}}",
        ],
      },
      {
        heading: "Extras",
        body: [
          "Every Gippsland Firewood plan includes Gum Club membership: members-only deals, {{clubDelivery}} and entry into our monthly winter draw, subject to the [draw terms](/legal/giveaway-terms). Rosedale doesn't list a regular delivery plan or membership.",
        ],
      },
      {
        heading: "Ordering and payment",
        body: [
          "Rosedale has an online shop with checkout. Their site lists payment as cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
          "At Gippsland Firewood you [book online](/book), see your weekly price including GST before you confirm, and we confirm your delivery before anything is charged.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If you've got the space for a full truck of red gum, want to buy once for the whole season and you're within 75 km of Rosedale, a truckload makes sense. If you'd rather never think about firewood, keep the woodpile small and spread the cost, a Gippsland Firewood weekly plan is built for exactly that.",
          "Details for Rosedale Firewood were taken from their published pages on 8 December 2026 and may change. Confirm with them before you order.",
        ],
      },
    ],
  },
];
