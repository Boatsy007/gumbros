/**
 * Blog articles. Factual, individually written, no invented statistics.
 * Prices are pulled from config at render time via the {{tokens}} below.
 * Inline links use [text](/path). A string array renders as a bullet list.
 */

export type ArticleBlock = string | string[];
export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string; // ISO date
  readMinutes: number;
  /** ISO date facts were last checked (comparison articles). */
  updated?: string;
  intro: ArticleBlock[];
  sections: { heading: string; body: ArticleBlock[] }[];
};

import { comparisonArticles } from "./blog-compare";

const guides: Article[] = [
  {
    slug: "how-much-firewood-do-i-need",
    title: "How much firewood do I need for winter?",
    description:
      "How much firewood a home needs depends on your heater, house and habits. Here's how to work out the right amount for your home in Gippsland.",
    published: "2026-12-08",
    readMinutes: 4,
    intro: [
      "It's the question everyone asks, and the honest answer is: it depends. Two houses on the same street can burn very different amounts of wood. Here's what makes the difference, and how to land on the right amount without overbuying or running out.",
    ],
    sections: [
      {
        heading: "What affects how much wood you'll burn",
        body: [
          [
            "Your heater: its size, age and efficiency all change how much wood it needs.",
            "Your home: bigger, draughtier or poorly insulated homes lose heat faster.",
            "How you use it: a fire lit for a few evening hours uses far less than one running from breakfast to bedtime.",
            "Your wood: dense, dry hardwood like seasoned red gum gives you longer burns than lighter or wetter timber.",
            "The weather: a cold snap or a long, wet winter will push usage up.",
          ],
        ],
      },
      {
        heading: "A simple way to work it out",
        body: [
          "The most reliable guide is your own usage. Next time you buy wood, note roughly how long it lasts, then use that to plan the rest of the season. If you're new to a home or a heater, start with a middle-sized amount and adjust once you know how quickly you go through it.",
        ],
      },
      {
        heading: "Ordering the right amount",
        body: [
          "We sell premium seasoned red gum by the cubic metre, as a one-off order or as a monthly winter subscription (one delivery a month, April to August):",
          "{{planList}}",
          "Every order includes free delivery. If you're unsure, start with a one-off order, see how long it lasts, then top up or switch to monthly deliveries for the rest of winter.",
        ],
      },
    ],
  },
  {
    slug: "how-to-store-firewood",
    title: "How to store firewood so it burns well",
    description:
      "Good firewood can be ruined by bad storage. Here's how to stack and store red gum so it stays dry and burns hot all winter.",
    published: "2026-12-08",
    readMinutes: 3,
    intro: [
      "Seasoned firewood burns best when it stays dry. Store it badly and it can soak up moisture, so it's harder to light, smokier and less efficient. The good news is that storing it well is simple.",
    ],
    sections: [
      {
        heading: "The basics",
        body: [
          [
            "Get it off the ground. Stack wood on pallets, a rack or timber bearers so moisture can't wick up from the soil.",
            "Cover the top, not the sides. A roof, lid or tarp over the top keeps rain off, while open sides let air move through and keep the wood dry.",
            "Leave a gap. Keep stacks a little away from walls and fences so air can circulate.",
            "Stack it neatly. A tidy stack with pieces lying in the same direction dries better and is less likely to topple.",
          ],
        ],
      },
      {
        heading: "Keep a little inside",
        body: [
          "Bring a day or two's worth indoors or onto a covered verandah so you're never lighting the fire with damp wood straight from the pile.",
        ],
      },
      {
        heading: "Safety first",
        body: [
          [
            "Keep firewood a safe distance from your heater and flue.",
            "Wear gloves when handling wood, and watch for spiders and other critters that like woodpiles.",
            "Check with your local council and fire authority about any rules for storing wood on your property, particularly in bushfire-prone areas.",
          ],
        ],
      },
      {
        heading: "Short on space?",
        body: [
          "If you don't have room for a big woodpile, the [monthly winter subscription](/#subscriptions) is the answer: a smaller amount of red gum arrives once a month from April to August, so you only need to store a month's worth at a time.",
        ],
      },
    ],
  },
  {
    slug: "firewood-subscription-vs-bulk-load",
    title: "Monthly winter firewood or one big load? How to choose",
    description:
      "Buying a big load of firewood before winter means storage, stacking and guesswork. Here's how a monthly winter subscription compares, and who each suits.",
    published: "2026-12-08",
    readMinutes: 4,
    intro: [
      "The traditional way to buy firewood is one big load before winter. It works, but it comes with a woodpile, a weekend of stacking and a guess about how much you'll need. We offer both: one-off orders by the cubic metre, or a monthly winter subscription that delivers red gum once a month from April to August.",
    ],
    sections: [
      {
        heading: "The trouble with one big load",
        body: [
          [
            "You need the space: a shed, a covered bay or a corner of the yard big enough for a winter's worth of wood.",
            "You pay for it all up front, before you've lit a single fire.",
            "You have to guess how much you'll burn. Guess low and you're reordering mid-winter; guess high and you're storing wood until next year.",
            "A big pile is harder to keep dry, and damp wood burns poorly.",
          ],
        ],
      },
      {
        heading: "How a firewood subscription works",
        body: [
          "Choose 1, 2 or 3 cubic metres and we deliver that much premium seasoned red gum once a month in April, May, June, July and August: five deliveries in total. Each delivery costs $30 less than our one-off price, and delivery is always free. It's a winter subscription, not a forever one: it ends after August and never renews without your OK.",
          "{{planList}}",
        ],
      },
      {
        heading: "Who it suits",
        body: [
          [
            "Homes with limited storage, including units, townhouses and smaller blocks.",
            "Anyone who'd rather spread the cost across the season.",
            "People who don't want to think about firewood at all.",
          ],
        ],
      },
      {
        heading: "The bottom line",
        body: [
          "If you have the room and want it done in one go, a one-off order of 2 or 3 cubic metres is great value. If space is tight or you'd rather spread the cost, the monthly winter subscription saves $150 across the season compared with buying the same wood one-off. Either way, [ordering takes a couple of minutes](/order) and you see the full price, including GST and free delivery, before you pay.",
        ],
      },
    ],
  },
];

export const articles: Article[] = [...comparisonArticles, ...guides];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
