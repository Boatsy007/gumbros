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
      "Comparing Gippsland Firewood's cubic-metre orders and winter subscription with Rosedale Firewood's truckloads: order size, price, delivery, payment and storage, using each business's published details.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 4,
    intro: [
      "Rosedale Firewood and Gippsland Firewood both sell red gum in Central Gippsland, but in completely different ways. Rosedale sells by the truckload from its yard on the Princes Highway. We sell by the cubic metre, 1 to 3 m³ at a time, as a one-off order or a monthly winter subscription. Here's the honest comparison.",
    ],
    sections: [
      { heading: "Side by side", body: ["{{comparison:rosedale-firewood}}"] },
      {
        heading: "Truckload vs cubic metre",
        body: [
          "Rosedale's red gum is listed at $2,700 for a truck with a 10.75 m³ bin, with delivery included up to 75 km from Rosedale and $3 per kilometre after that, or $1,020 for a little truck plus $3 per kilometre. Their site says deliveries are a minimum of a quarter truck.",
          "Gippsland Firewood sells smaller amounts: 1, 2 or 3 cubic metres from {{lowestPrice}}, with free delivery to our service areas, either once or every month from April to August.",
          "A full truck works out cheaper per cubic metre on paper, but it's a lot more wood to pay for at once. When comparing any firewood prices, check whether a cubic metre is measured loose or stacked, which species it is and whether delivery is included. The real question is how much wood you want at a time.",
        ],
      },
      {
        heading: "Storage and cash flow",
        body: [
          "A full truck is a lot of wood to store, stack and keep dry, and it's paid for up front. Smaller orders need less room, and the monthly winter subscription spreads the cost across the season.",
          "{{planList}}",
        ],
      },
      {
        heading: "Extras",
        body: [
          "Every Gippsland Firewood order includes free delivery within our service areas, and anyone can join the free Gum Club mailing list for members-only deals. Rosedale doesn't list a regular delivery subscription.",
        ],
      },
      {
        heading: "Ordering and payment",
        body: [
          "Rosedale has an online shop with checkout. Their site lists payment as cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
          "At Gippsland Firewood you [order online](/order) and pay securely by card through Stripe, seeing the full price, including GST and free delivery, before you pay.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If you've got the space for a full truck of red gum, want to buy once for the whole season and you're within 75 km of Rosedale, a truckload makes sense. If you'd rather buy a few cubic metres at a time with free delivery, or have red gum turn up every month of winter, Gippsland Firewood is built for exactly that.",
          "Details for Rosedale Firewood were taken from their published pages on 8 December 2026 and may change. Confirm with them before you order.",
        ],
      },
    ],
  },
];
