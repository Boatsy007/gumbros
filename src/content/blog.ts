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
    slug: "why-we-sell-firewood-by-weight",
    title: "Why we sell firewood by the kilo, not the cubic metre",
    description:
      "Firewood is usually sold by the loose or stacked cubic metre, which makes prices hard to compare. Here's why Gippsland Firewood sells red gum by weight instead.",
    published: "2026-12-08",
    readMinutes: 3,
    intro: [
      "Shop around for firewood and you'll see prices per \"cubic metre\", per \"load\", per \"trailer\" or per \"bag\". They're hard to compare because a cubic metre of firewood isn't a fixed amount of wood. That's why we sell our red gum by weight.",
    ],
    sections: [
      {
        heading: "Loose vs stacked cubic metres",
        body: [
          "A cubic metre is a volume: one metre long, one metre wide and one metre high. Firewood can fill that space in two very different ways.",
          [
            "Loose (or thrown) cubic metre: split wood tipped into the space as it falls, with plenty of air gaps between pieces.",
            "Stacked cubic metre: wood neatly stacked, so the pieces sit closer together and there's less air.",
          ],
          "Because of those air gaps, a loose cubic metre holds noticeably less timber than a stacked one. And how a load is tipped, split and measured can change how much wood you actually get.",
        ],
      },
      {
        heading: "Why weight is clearer",
        body: [
          "A kilogram is a kilogram. When you buy by weight, you know exactly how much wood you're paying for, and you can compare one week to the next.",
          "Our [weekly plans](/#plans) deliver a set weight of premium seasoned red gum every week, from {{lightKg}} kg to {{maxKg}} kg, starting at {{lowestWeekly}} a week including GST:",
          "{{planList}}",
        ],
      },
      {
        heading: "What to check when comparing firewood",
        body: [
          [
            "Is it priced by weight, loose cubic metre or stacked cubic metre?",
            "Which species is it? Dense hardwoods like red gum burn very differently to lighter timbers.",
            "Is it seasoned (dried) or green?",
            "Is delivery included?",
            "Are prices shown including GST?",
          ],
          "Ready to sort your winter? [Book a weekly plan](/book) in a couple of minutes.",
        ],
      },
    ],
  },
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
        heading: "Matching a weekly plan to your home",
        body: [
          "Our weekly plans give you a set amount of red gum every week, so you can choose the size that matches how you use your fire:",
          "{{planList}}",
          "Every weekly plan includes free weekly delivery and Gum Club membership. Start with the plan that sounds closest, and move up or down once you know how quickly you burn through it.",
          "Wondering why we sell by weight? Here's [why we sell firewood by the kilo](/blog/why-we-sell-firewood-by-weight).",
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
          "If you don't have room for a big woodpile, a [weekly plan](/#plans) is the answer: a smaller, manageable amount of red gum arrives on a regular schedule, so you only need to store a week's worth at a time.",
        ],
      },
    ],
  },
  {
    slug: "firewood-subscription-vs-bulk-load",
    title: "Firewood subscription or one big load? Why we deliver weekly",
    description:
      "Buying a big load of firewood before winter means storage, stacking and guesswork. Here's how a weekly red gum subscription compares, and who it suits.",
    published: "2026-12-08",
    readMinutes: 4,
    intro: [
      "The traditional way to buy firewood is one big load before winter. It works, but it comes with a woodpile, a weekend of stacking and a guess about how much you'll need. We built Gippsland Firewood around a different idea: a set amount of red gum, delivered every week.",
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
        heading: "How a weekly subscription works",
        body: [
          "Choose a plan by weight and we deliver that much premium seasoned red gum every week. Plans start at {{lowestWeekly}} a week, and every plan includes free weekly delivery and Gum Club membership.",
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
            "Families who want Gum Club perks, including members-only deals and entry into our monthly winter draw, subject to the [draw terms](/legal/giveaway-terms).",
          ],
        ],
      },
      {
        heading: "The bottom line",
        body: [
          "A weekly subscription means you only ever store a week's worth of wood, you never run out, and you know exactly what it costs each week. [Booking takes a couple of minutes](/book), and you'll see your price before you confirm.",
        ],
      },
    ],
  },
];

export const articles: Article[] = [...comparisonArticles, ...guides];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
