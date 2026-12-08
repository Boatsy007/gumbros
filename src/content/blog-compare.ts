/**
 * Competitor comparison articles. Every fact about another business must match
 * src/content/competitors.ts and its sources. Re-check and update `updated` before
 * each winter. "{{comparison}}" / "{{comparison:slug}}" renders the comparison table.
 */
import type { Article } from "./blog";

export const comparisonArticles: Article[] = [
  {
    slug: "firewood-suppliers-central-gippsland-compared",
    title: "Firewood suppliers in Central Gippsland compared",
    description:
      "An honest side-by-side of Gumbros Firewood, Rosedale Firewood, AAA Firewood and Yinnar Firewood Distributors: red gum prices, minimum orders, delivery and weekly plans.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 5,
    intro: [
      "Search for firewood near Traralgon, Morwell or Maffra and a handful of local suppliers come up. They all sell wood, but in very different ways: by the truck, by the scoop, by the cubic metre or by the week. Here's how they compare, using only what each business publishes.",
      "We're Gumbros, so we're not neutral. That's why every fact about another supplier below comes from their own website or public listing, with links at the bottom, and why we've said so where they come out ahead.",
    ],
    sections: [
      { heading: "The comparison at a glance", body: ["{{comparison}}"] },
      {
        heading: "Rosedale Firewood",
        body: [
          "Rosedale Firewood sells several species from its yard on the Princes Highway at Rosedale, including red gum, grey box and red box, sugar gum and mixed species. Their site says the wood is grown in NSW and Queensland and brought to Gippsland.",
          "Red gum is sold by the truck ($2,700 for a truck with a 10.75 m³ bin, delivery included up to 75 km then $3 per extra km) or by the little truck ($1,020 plus $3 per km). Their site says deliveries are a minimum of a quarter truck, and lists payment as cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
          "If you have room for a full truck, Rosedale's price per metre works out a little lower than ours. Where Gumbros is different is order size: you can book a single loose cubic metre, or a set amount every week, without committing to a truckload.",
          "Read more: [Gumbros vs Rosedale Firewood](/blog/gumbros-vs-rosedale-firewood).",
        ],
      },
      {
        heading: "AAA Firewood",
        body: [
          "AAA Firewood, which trades as AAA Firewood Sales, is based at Trafalgar East and sells seasoned firewood across West Gippsland and the Latrobe Valley. It lists around 50 towns it services and opening hours of 8am to 5pm, seven days. Its page doesn't publish prices or name the species it sells, so you'll need to call for a quote.",
          "Read more: [Gumbros vs AAA Firewood](/blog/gumbros-vs-aaa-firewood).",
        ],
      },
      {
        heading: "Yinnar Firewood Distributors",
        body: [
          "Yinnar Firewood Distributors appears in Google Maps results as a firewood supplier. We couldn't find a website or published prices for them, so the fair way to compare is to give them a call.",
        ],
      },
      {
        heading: "Why Gumbros",
        body: [
          [
            "Order what you need: one-off red gum from a single loose cubic metre, at {{oneOffPrice}} including GST.",
            "Weekly plans: red gum by weight, from {{lightKg}} kg to {{maxKg}} kg a week, starting at {{lowestWeekly}} a week. None of the other suppliers above publishes a weekly plan.",
            "Gum Club: {{clubDelivery}} standard delivery and entry into our monthly winter draw, included with every weekly plan.",
            "Every price published including GST, and you see your total before you confirm a booking.",
          ],
          "Check whether [we deliver to your town](/firewood-delivery), or [book online](/book) in a couple of minutes.",
        ],
      },
      {
        heading: "A note on these comparisons",
        body: [
          "Details for other suppliers were taken from their published pages on 8 December 2026 and can change at any time. Always confirm with the supplier before you order. If you run one of these businesses and something here is out of date, let us know and we'll correct it.",
        ],
      },
    ],
  },
  {
    slug: "gumbros-vs-rosedale-firewood",
    title: "Gumbros vs Rosedale Firewood: which suits your home?",
    description:
      "Comparing Gumbros Firewood and Rosedale Firewood on red gum price, minimum order, delivery, payment and weekly plans, using each business's published details.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 4,
    intro: [
      "Rosedale Firewood and Gumbros both sell red gum in Central Gippsland, but they're built for different buyers. Rosedale sells by the truckload from its yard on the Princes Highway. Gumbros sells by the loose cubic metre or by the week. Here's the honest comparison.",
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
          "This is the big difference. Rosedale's site says deliveries are a minimum of a quarter truck, and its red gum is listed by the truck or the little truck. At Gumbros you can book a single loose cubic metre, or up to five in one online booking.",
          "That matters if you're short on space, renting, or just don't want a mountain of wood in the driveway.",
        ],
      },
      {
        heading: "Weekly plans",
        body: [
          "Rosedale doesn't list a regular delivery plan. Gumbros weekly plans deliver a set weight of red gum on a regular schedule:",
          "{{planList}}",
          "Every weekly plan includes Gum Club membership: {{clubDelivery}} standard delivery and entry into our monthly winter draw, subject to the [draw terms](/legal/giveaway-terms).",
        ],
      },
      {
        heading: "Ordering and payment",
        body: [
          "Rosedale has an online shop with checkout. Their site lists payment as cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
          "At Gumbros you [book online](/book), see your total including GST before you confirm, and we confirm your delivery before anything is charged.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If you've got space for a full truck of red gum and you're within 75 km of Rosedale, their truck price per metre is hard to beat. If you'd rather buy a metre at a time, or have red gum turn up every week with Gum Club included, Gumbros is built for exactly that.",
          "Details for Rosedale Firewood were taken from their published pages on 8 December 2026 and may change. Confirm with them before you order.",
        ],
      },
    ],
  },
  {
    slug: "gumbros-vs-aaa-firewood",
    title: "Gumbros vs AAA Firewood: comparing your options",
    description:
      "How Gumbros Firewood compares with AAA Firewood (AAA Firewood Sales) on pricing, wood type, ordering, delivery areas and weekly plans in the Latrobe Valley.",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 3,
    intro: [
      "AAA Firewood, which trades as AAA Firewood Sales, is based at Trafalgar East and sells seasoned firewood across West Gippsland and the Latrobe Valley. Our delivery areas overlap in places like Traralgon, Morwell, Tyers, Toongabbie, Glengarry and Cowwarr. Here's how the two compare.",
    ],
    sections: [
      { heading: "Side by side", body: ["{{comparison:aaa-firewood}}"] },
      {
        heading: "Prices and wood type",
        body: [
          "AAA Firewood's page doesn't publish prices or say which species it sells, so you'll need to call them for a quote. Gumbros sells one product, premium seasoned red gum, at a published {{oneOffPrice}} per loose cubic metre, including GST.",
        ],
      },
      {
        heading: "Coverage and hours",
        body: [
          "AAA lists around 50 towns across West Gippsland and the Latrobe Valley, from Bunyip and Warragul through to Traralgon, and opening hours of 8am to 5pm, seven days. That's a wider area than ours: Gumbros currently delivers to nine towns across Central Gippsland, and you can [see each one here](/firewood-delivery).",
        ],
      },
      {
        heading: "Weekly plans and the Gum Club",
        body: [
          "AAA doesn't list a regular delivery plan. Gumbros weekly plans start at {{lowestWeekly}} a week and include scheduled delivery and Gum Club membership, which gets you {{clubDelivery}} standard delivery and entry into our monthly winter draw.",
          "{{planList}}",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If you're west of the Latrobe Valley, or want a species other than red gum, AAA Firewood may cover you where we don't yet. If you're in one of our towns and want red gum with a published price, online booking and the option of a weekly plan, [book with Gumbros](/book).",
          "Details for AAA Firewood were taken from their published pages on 8 December 2026 and may change. Confirm with them before you order.",
        ],
      },
    ],
  },
];
