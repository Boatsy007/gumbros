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
    slug: "what-is-a-loose-cubic-metre",
    title: "What is a loose cubic metre of firewood?",
    description:
      "Firewood is often sold by the loose cubic metre. Here's what that actually means, how it differs from a stacked cubic metre, and what to check before you buy.",
    published: "2026-12-08",
    readMinutes: 3,
    intro: [
      "If you've shopped around for firewood, you've probably seen prices per \"cubic metre\" and wondered why they're so hard to compare. The answer usually comes down to one word: loose.",
    ],
    sections: [
      {
        heading: "Loose vs stacked",
        body: [
          "A cubic metre is a volume: one metre long, one metre wide and one metre high. Firewood can fill that space in two very different ways.",
          [
            "Loose (or thrown) cubic metre: the split wood is tipped or thrown into the space as it falls, leaving plenty of air gaps between pieces.",
            "Stacked cubic metre: the wood is neatly stacked, so the pieces sit closer together and there's less air.",
          ],
          "Because loose wood has more air gaps, a loose cubic metre holds less timber than a stacked cubic metre. Neither is wrong. They're just different measures, and you need to know which one you're paying for.",
        ],
      },
      {
        heading: "Why it matters when comparing prices",
        body: [
          "A low price per cubic metre isn't necessarily a better deal if it's a different measure. When you compare suppliers, check:",
          [
            "Is the price per loose or stacked cubic metre?",
            "Which species of wood is it? Dense hardwoods like red gum burn very differently to lighter timbers.",
            "Is it seasoned (dried) or green?",
            "Is delivery included, and what does it cost?",
            "Are prices shown including GST?",
          ],
        ],
      },
      {
        heading: "How we sell firewood",
        body: [
          "Our one-off red gum is priced at {{oneOffPrice}} per loose cubic metre, in Australian dollars and including GST. We say \"loose\" because that's how it's measured, and we'd rather be upfront than have you guess.",
          "Our [weekly plans](/#plans) work differently: they're sold by weight (from {{lightKg}} kg to {{maxKg}} kg a week), with scheduled delivery and Gum Club membership included in the weekly price.",
          "Ready to order? [Book a delivery](/book) in a couple of minutes.",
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
          "Every weekly plan includes scheduled delivery and Gum Club membership. If you'd rather stock up in one go, one-off red gum is {{oneOffPrice}} per loose cubic metre.",
          "Not sure about measures? Here's [what a loose cubic metre actually means](/blog/what-is-a-loose-cubic-metre).",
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
    slug: "weekly-firewood-plan-vs-one-off",
    title: "Weekly firewood plan or one-off load: which is right for you?",
    description:
      "Should you buy firewood in one big load or on a weekly plan? We compare the two options so you can pick what suits your home, space and budget.",
    published: "2026-12-08",
    readMinutes: 4,
    intro: [
      "At Gippsland Firewood you can buy red gum two ways: a one-off load whenever you need it, or a weekly plan that delivers on a regular schedule. Both get you the same premium seasoned red gum. The right choice depends on your space, your budget and how much you like thinking about firewood.",
    ],
    sections: [
      {
        heading: "One-off loads",
        body: [
          "One-off red gum is {{oneOffPrice}} per loose cubic metre. It suits you if:",
          [
            "you've got shed or yard space to store a decent amount",
            "you like to stock up before winter and be done with it",
            "you only use your fire occasionally",
          ],
        ],
      },
      {
        heading: "Weekly plans",
        body: [
          "Weekly plans start from {{lowestWeekly}} a week and include scheduled delivery and Gum Club membership. They suit you if:",
          [
            "you're short on storage space and want a smaller, tidier woodpile",
            "you'd rather spread the cost across the season than pay for a big load up front",
            "you don't want to keep checking the woodpile and reordering",
            "you want Gum Club perks, including entry into our monthly winter draw, subject to the draw terms",
          ],
          "{{planList}}",
        ],
      },
      {
        heading: "The bottom line",
        body: [
          "If you've got room and like to stock up, go one-off. If you'd rather never think about firewood again, go weekly. Either way, [booking takes a couple of minutes](/book), and you'll see your price before you confirm.",
        ],
      },
    ],
  },
];

export const articles: Article[] = [...comparisonArticles, ...guides];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
