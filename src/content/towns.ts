/**
 * Delivery town pages. Each town is written individually — no find-and-replace copy.
 * Keep every local detail factual. Pricing is never written here: pages pull it from config.
 *
 * Inline links use [text](/path).
 */

export type TownPage = {
  slug: string;
  /** Must match a suburb in serviceAreas (src/config/business.ts). */
  suburb: string;
  council: "Latrobe City" | "Wellington Shire";
  metaDescription: string;
  headline: string;
  intro: string[];
  local: { heading: string; body: string[] };
  tip: { heading: string; body: string };
  suggestedPlan: { planId: string; why: string };
  nearby: string[];
};

export const towns: TownPage[] = [
  {
    slug: "cowwarr",
    suburb: "Cowwarr",
    council: "Wellington Shire",
    metaDescription:
      "Red gum firewood delivered weekly, fortnightly or monthly in Cowwarr, home of Gippsland Firewood. Plans from {{lowestPrice}} a delivery with free delivery and Gum Club included.",
    headline: "Firewood delivery in Cowwarr, our home patch.",
    intro: [
      "Gippsland Firewood is based in Cowwarr, so this is the town we know best. Our neighbours here get the same premium seasoned red gum, the same straightforward pricing and the same easy online booking as everyone else. They just don't have far to wait.",
      "Cowwarr sits in the Wellington Shire near the Thomson River, surrounded by farming land, and winter mornings out here can be properly cold. A good wood heater and a steady supply of dry hardwood make all the difference.",
    ],
    local: {
      heading: "Built for country blocks",
      body: [
        "Plenty of Cowwarr homes sit on larger blocks with long driveways and sheds, and the fire often runs most of the day. A bigger plan keeps the woodbox full without you having to split, stack and guess how much to order.",
        "If you'd rather never think about it, a [firewood plan](/#plans) keeps red gum turning up on a regular schedule, with Gum Club membership included.",
      ],
    },
    tip: {
      heading: "Tell us where to drop it",
      body: "When you book, add a note about where you want the wood: beside the shed, near the back door, or anywhere clear of the septic and the dog. We'd rather put it in the right spot the first time.",
    },
    suggestedPlan: { planId: "full-gum", why: "Country homes that run the heater most of the day often suit a bigger regular supply." },
    nearby: ["toongabbie", "heyfield", "glengarry"],
  },
  {
    slug: "traralgon",
    suburb: "Traralgon",
    council: "Latrobe City",
    metaDescription:
      "Premium red gum firewood delivered weekly, fortnightly or monthly to Traralgon (3844). Plans from {{lowestPrice}} a delivery, with free delivery and Gum Club membership. Book online.",
    headline: "Red gum firewood delivered to Traralgon.",
    intro: [
      "Traralgon is one of Gippsland's biggest regional centres, and its households are busy. Between work, school runs and footy training, nobody wants to spend a Saturday chasing firewood. That's exactly why we built Gippsland Firewood: premium red gum, booked online, delivered to your door. No mucking around.",
      "We deliver right across Traralgon, from established streets near the centre of town to newer estates on the edges.",
    ],
    local: {
      heading: "Made for town yards",
      body: [
        "Many Traralgon homes have smaller backyards or side access, so there isn't always room for a huge pile. A regular plan solves that: you get a manageable amount of wood on a regular schedule instead of one big load that takes over the yard.",
        "Pick a plan by weight, and we'll keep it coming weekly, fortnightly or monthly. [Compare the plans](/#plans).",
      ],
    },
    tip: {
      heading: "Side gates and driveways",
      body: "Let us know about narrow side gates, shared driveways or where you'd like the wood stacked. The unloading notes on our booking form go straight to the person delivering your order.",
    },
    suggestedPlan: { planId: "toasty-home", why: "A popular middle ground for town homes heating most evenings." },
    nearby: ["tyers", "morwell", "glengarry"],
  },
  {
    slug: "morwell",
    suburb: "Morwell",
    council: "Latrobe City",
    metaDescription:
      "Firewood delivery in Morwell (3840). Premium seasoned red gum from {{lowestPrice}} a delivery with free delivery, booked online with Gippsland Firewood.",
    headline: "Firewood delivery in Morwell, without the hassle.",
    intro: [
      "Morwell sits in the heart of the Latrobe Valley between Moe and Traralgon, and when the valley fog settles in over winter, a wood heater earns its keep. Gippsland Firewood delivers premium seasoned red gum to Morwell homes, with every price published up front.",
      "Set up a plan, weekly, fortnightly or monthly, and stop worrying about running low halfway through July.",
    ],
    local: {
      heading: "Simple, upfront pricing",
      body: [
        "Our plans are priced by weight, and every plan includes free delivery and Gum Club membership. All prices are in Australian dollars and include GST.",
        "Not sure how much you need? Our guide to [how much firewood you need](/blog/how-much-firewood-do-i-need) is a good place to start.",
      ],
    },
    tip: {
      heading: "Keep it dry",
      body: "Seasoned red gum burns best when it stays dry. Stack it off the ground, cover the top and leave the sides open to the air. Our [firewood storage guide](/blog/how-to-store-firewood) has the details.",
    },
    suggestedPlan: { planId: "toasty-home", why: "Suits most homes running the heater through the evening." },
    nearby: ["traralgon", "tyers", "glengarry"],
  },
  {
    slug: "glengarry",
    suburb: "Glengarry",
    council: "Latrobe City",
    metaDescription:
      "Red gum firewood delivered weekly, fortnightly or monthly to Glengarry (3854). Plans from {{lowestPrice}} a delivery with free delivery. Book online with Gippsland Firewood.",
    headline: "Red gum firewood for Glengarry homes.",
    intro: [
      "Glengarry is a small Latrobe City township a short drive from Traralgon, with a mix of town blocks and rural properties around it. It's also close to our base in Cowwarr, so it's well and truly on our regular delivery runs.",
      "Whether you're heating a family home or a farmhouse, we'll bring the red gum to you.",
    ],
    local: {
      heading: "A steady supply, sized to suit",
      body: [
        "Glengarry homes come in all sizes, so our [plans](/#plans) do too: from a light top-up for weekend fires to a full supply for homes that heat all day. Every plan includes free delivery and Gum Club membership.",
      ],
    },
    tip: {
      heading: "Gum Club perks",
      body: "Gum Club members get members-only deals and discounts by email. It's free to [join on its own](/gum-club), and every plan includes membership.",
    },
    suggestedPlan: { planId: "full-gum", why: "Good for homes on bigger blocks where the fire runs a lot of the day." },
    nearby: ["toongabbie", "cowwarr", "traralgon"],
  },
  {
    slug: "toongabbie",
    suburb: "Toongabbie",
    council: "Latrobe City",
    metaDescription:
      "Firewood delivery in Toongabbie (3856). Premium seasoned red gum from nearby Cowwarr, from {{lowestPrice}} a delivery with free delivery. Book online.",
    headline: "Firewood delivery in Toongabbie, from just up the road.",
    intro: [
      "Toongabbie is a rural township on the eastern side of Latrobe City and one of our nearest neighbours to Cowwarr. If you live here, your red gum doesn't have far to travel.",
      "Gippsland Firewood delivers premium seasoned red gum firewood to Toongabbie homes and properties, booked online in a couple of minutes.",
    ],
    local: {
      heading: "Country delivery, done properly",
      body: [
        "Rural properties come with their own quirks: long driveways, gates, livestock and soft ground after rain. Tell us what we need to know in the unloading notes when you [book](/book), and we'll plan around it.",
      ],
    },
    tip: {
      heading: "Wet-weather access",
      body: "If your driveway gets boggy in winter, let us know where we can safely drop the wood. A spot on firm ground close to the house beats a stuck truck.",
    },
    suggestedPlan: { planId: "full-gum", why: "A solid regular supply for homes that heat through the day." },
    nearby: ["cowwarr", "glengarry", "heyfield"],
  },
  {
    slug: "tyers",
    suburb: "Tyers",
    council: "Latrobe City",
    metaDescription:
      "Red gum firewood delivered weekly, fortnightly or monthly to Tyers (3844). Plans from {{lowestPrice}} a delivery with free delivery and Gum Club included. Book online with Gippsland Firewood.",
    headline: "Red gum firewood delivered to Tyers.",
    intro: [
      "Tyers sits just north of Traralgon, close to the Tyers River and the bush around Moondarra. Plenty of homes here are on larger, leafy blocks, and plenty of them rely on a wood heater when winter sets in.",
      "Gippsland Firewood delivers premium seasoned red gum to Tyers, with clear prices and online booking.",
    ],
    local: {
      heading: "No giant woodpile required",
      body: [
        "A [firewood plan](/#plans) delivers a set amount of red gum on a regular schedule, so you only ever need room for one delivery's worth. Less stacking, less mess, and the wood stays drier.",
      ],
    },
    tip: {
      heading: "Tyers and the 3844 postcode",
      body: "Tyers shares the 3844 postcode with Traralgon and some other localities. When you book, choose Tyers by name so we know exactly where you are.",
    },
    suggestedPlan: { planId: "toasty-home", why: "A comfortable amount for most homes." },
    nearby: ["traralgon", "glengarry", "morwell"],
  },
  {
    slug: "heyfield",
    suburb: "Heyfield",
    council: "Wellington Shire",
    metaDescription:
      "Firewood delivery in Heyfield (3858). Premium seasoned red gum from {{lowestPrice}} a delivery, with free delivery and Gum Club membership. Book online.",
    headline: "Firewood delivery in Heyfield.",
    intro: [
      "Heyfield is a timber town with a long history in the trade, and it's the gateway to Lake Glenmaggie and the high country. People here know good wood when they see it.",
      "Gippsland Firewood delivers premium seasoned red gum to Heyfield homes, with every price published and booking done online.",
    ],
    local: {
      heading: "Cold mornings, sorted",
      body: [
        "Sitting at the foot of the ranges, Heyfield gets its share of frosty winter mornings. A [firewood plan](/#plans) means there's always dry red gum ready to go, and you'll never have to ration the last few pieces.",
      ],
    },
    tip: {
      heading: "Seasoned means ready",
      body: "Seasoned red gum has had time to dry, so it lights more easily and burns cleaner than green wood. Keep it covered and off the ground once it's delivered.",
    },
    suggestedPlan: { planId: "full-gum", why: "Good for homes that keep the fire going from morning to night." },
    nearby: ["cowwarr", "tinamba", "maffra"],
  },
  {
    slug: "tinamba",
    suburb: "Tinamba",
    council: "Wellington Shire",
    metaDescription:
      "Red gum firewood delivered weekly, fortnightly or monthly to Tinamba (3859). Plans from {{lowestPrice}} a delivery with free delivery and Gum Club included. Book online with Gippsland Firewood.",
    headline: "Red gum firewood delivered to Tinamba.",
    intro: [
      "Tinamba is a small farming township in the Wellington Shire near Maffra and Heyfield, surrounded by some of the region's dairy country. Small town, big winters.",
      "Gippsland Firewood delivers premium seasoned red gum to Tinamba homes and farms, booked online with no phone tag required.",
    ],
    local: {
      heading: "Farm-friendly delivery",
      body: [
        "Working farms run on their own timetable. Add any gate codes, stock warnings or preferred drop spots in the unloading notes when you [book](/book), and we'll work around you.",
      ],
    },
    tip: {
      heading: "Never run low at calving time",
      body: "When the farm is flat out, the last thing you need is an empty woodshed. A regular plan keeps red gum arriving on a regular schedule.",
    },
    suggestedPlan: { planId: "full-gum", why: "Suits farmhouses where the heater runs most of the day." },
    nearby: ["maffra", "heyfield", "cowwarr"],
  },
  {
    slug: "maffra",
    suburb: "Maffra",
    council: "Wellington Shire",
    metaDescription:
      "Firewood delivery in Maffra (3860). Premium seasoned red gum from {{lowestPrice}} a delivery with free delivery, booked online with Gippsland Firewood.",
    headline: "Firewood delivery in Maffra.",
    intro: [
      "Maffra is the heart of the Macalister Irrigation District and one of Gippsland's great dairy towns. From homes in town to farms on the outskirts, Gippsland Firewood delivers premium seasoned red gum across Maffra.",
      "Choose a plan, weekly, fortnightly or monthly, and let us take care of the rest.",
    ],
    local: {
      heading: "Town or farm, we'll get it there",
      body: [
        "In town, a regular plan keeps your woodpile small and tidy. Out on the farm, a bigger plan keeps the heater fed through the coldest months. Either way, prices are published up front, in Australian dollars and including GST.",
      ],
    },
    tip: {
      heading: "Plan ahead for winter",
      body: "Red gum is in demand once the cold sets in. Signing up early for winter means you're not left scrambling on the first frosty weekend.",
    },
    suggestedPlan: { planId: "toasty-home", why: "A reliable amount for most Maffra homes." },
    nearby: ["tinamba", "heyfield", "cowwarr"],
  },
];

export const townBySlug = (slug: string) => towns.find((t) => t.slug === slug);
export const townBySuburb = (suburb: string) => towns.find((t) => t.suburb === suburb);
