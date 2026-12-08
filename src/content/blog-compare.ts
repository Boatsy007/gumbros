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
      "Comparing Gippsland Firewood and Rosedale Firewood on red gum price, minimum order, delivery, payment and weekly plans, using each business's published details.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 4,
    intro: [
      "Rosedale Firewood and Gippsland Firewood both sell red gum in Central Gippsland, but they're built for different buyers. Rosedale sells by the truckload from its yard on the Princes Highway. Gippsland Firewood sells by the loose cubic metre or by the week. Here's the honest comparison.",
    ],
    sections: [
      { heading: "Side by side", body: ["{{comparison:rosedale-firewood}}"] },
      {
        heading: "Price per metre",
        body: [
          "Rosedale's red gum truck is $2,700 for a 10.75 m³ bin, with delivery included up to 75 km from Rosedale and $3 per kilometre after that. If you can take a full truck and you're within that range, that works out to roughly $251 per cubic metre of bin capacity, a little under our {{oneOffPrice}} per loose cubic metre.",
          "Their smaller option is a little truck of red gum at $1,020, plus a delivery fee of $3 per kilometre from Rosedale.",
        ],
      },
      {
        heading: "Order size",
        body: [
          "This is the big difference. Rosedale's site says deliveries are a minimum of a quarter truck, and its red gum is listed by the truck or the little truck. At Gippsland Firewood you can book a single loose cubic metre, or up to five in one online booking.",
          "That matters if you're short on space, renting, or just don't want a mountain of wood in the driveway.",
        ],
      },
      {
        heading: "Weekly plans",
        body: [
          "Rosedale doesn't list a regular delivery plan. Gippsland Firewood weekly plans deliver a set weight of red gum on a regular schedule:",
          "{{planList}}",
          "Every weekly plan includes Gum Club membership: {{clubDelivery}} and entry into our monthly winter draw, subject to the [draw terms](/legal/giveaway-terms).",
        ],
      },
      {
        heading: "Ordering and payment",
        body: [
          "Rosedale has an online shop with checkout. Their site lists payment as cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
          "At Gippsland Firewood you [book online](/book), see your total including GST before you confirm, and we confirm your delivery before anything is charged.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If you've got space for a full truck of red gum and you're within 75 km of Rosedale, their truck price per metre is hard to beat. If you'd rather buy a metre at a time, or have red gum turn up every week with Gum Club included, Gippsland Firewood is built for exactly that.",
          "Details for Rosedale Firewood were taken from their published pages on 8 December 2026 and may change. Confirm with them before you order.",
        ],
      },
    ],
  },
];
