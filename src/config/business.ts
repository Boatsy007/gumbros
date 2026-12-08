/**
 * Gippsland Firewood central configuration.
 *
 * Every business fact, price and availability flag on the site comes from here.
 * Change values here only — never hardcode prices or coverage in components.
 *
 * All prices are Australian dollars (AUD), GST inclusive.
 * Gippsland Firewood sells red gum subscriptions only (no one-off loads):
 * a plan sets the amount and price per delivery; the customer picks how often.
 */

export const business = {
  name: "Gippsland Firewood",
  shortName: "Gippsland Firewood",
  tagline: "Premium red gum firewood. Delivered to your door. No mucking around.",
  region: "Gippsland",
  baseTown: "Cowwarr",
  state: "VIC",
  country: "AU",
  product: "Premium seasoned Australian red gum firewood",
  /**
   * Proposed phone number. Hidden everywhere until ownership and
   * availability are confirmed — then set `enabled: true`.
   */
  phone: {
    display: "1800 GOT WOOD",
    dial: "1800468966",
    enabled: false,
  },
  /** Contact email — set once confirmed. Hidden while null. */
  email: null as string | null,
  /** ABN — set once confirmed. Hidden while null. */
  abn: null as string | null,
  /** Registered legal entity that trades as Gippsland Firewood (e.g. "Smith Holdings Pty Ltd"). */
  legalName: null as string | null,
  /** Postal address for privacy requests. */
  postalAddress: null as string | null,
  /** Social profiles — add only real, confirmed accounts. */
  social: [] as { label: string; href: string }[],
};

export const currency = { code: "AUD", gstInclusive: true } as const;

/** Gum Club membership. */
export const gumClub = {
  name: "The Gum Club",
  /** Free-to-join mailing list for member deals. Included with every plan. */
  freeToJoin: true,
  deliveryFee: 0,
  benefits: [
    "Members-only deals and discounts, sent to you first.",
    "Firewood news and winter tips by email. Unsubscribe any time.",
  ],
  includedInWeeklyPlans: true,
  /** Anyone can also join on its own at /gum-club. */
  joinPath: "/gum-club",
} as const;

export type Plan = {
  id: string;
  name: string;
  /** Kilograms of red gum per delivery (multiples of the 75 kg bag). */
  kg: number;
  /** Price per delivery, AUD incl. GST. */
  price: number;
  tagline: string;
  /** Real photograph of this plan's quantity (see assets.manifest.json). */
  image: string;
};

/** Subscription plans. Price is per delivery and includes delivery and Gum Club membership. */
export const weeklyPlans: readonly Plan[] = [
  { id: "light-heat", name: "Light Heat", kg: 75, price: 67, tagline: "Cosy nights and weekend fires.", image: "/images/plans/light-heat.jpg" },
  { id: "toasty-home", name: "Toasty Home", kg: 150, price: 107, tagline: "The everyday winter warmer.", image: "/images/plans/toasty-home.jpg" },
  { id: "full-gum", name: "Full Gum", kg: 225, price: 137, tagline: "For homes that live by the fire.", image: "/images/plans/full-gum.jpg" },
  { id: "absolute-unit", name: "Absolute Unit", kg: 300, price: 177, tagline: "For absolute units. You know who you are.", image: "/images/plans/absolute-unit.jpg" },
];
/** Alias: plans are no longer weekly-only. */
export const plans = weeklyPlans;

/** How often a customer can have their plan delivered. */
export const frequencies = [
  { id: "weekly", label: "Weekly", every: "week", adverb: "every week" },
  { id: "fortnightly", label: "Fortnightly", every: "fortnight", adverb: "every fortnight" },
  { id: "monthly", label: "Monthly", every: "month", adverb: "every month" },
] as const;
export type FrequencyId = (typeof frequencies)[number]["id"];
export const defaultFrequency: FrequencyId = "weekly";

/** Winter season sign-ups. Update each year. */
export const season = {
  name: "Winter 2027",
  /** First deliveries of the season. */
  firstDeliveries: "April 2027",
  firstDeliveriesShort: "April",
  /** Subscribers can cancel at any time. */
  cancelAnytime: true,
  /**
   * Delivery capacity is genuinely limited by truck runs. Keep this wording truthful:
   * never show invented counts, countdowns or "only X left" unless they are real.
   */
  limitedSpotsNote: "Delivery spots are limited. Each delivery run only fits so many homes, so spots go to whoever signs up first.",
};

export const weeklyPlanInclusions = [
  "Premium red gum firewood",
  "Free delivery, every delivery",
  "Gum Club membership",
  "Cancel anytime",
] as const;

export const lowestPrice = Math.min(...weeklyPlans.map((p) => p.price));

export type ServiceArea = {
  suburb: string;
  postcode: string;
  /** true only once delivery to this area is approved */
  approved: boolean;
};

/**
 * Delivery coverage. Only `approved: true` areas are offered to customers.
 * Add approved surrounding areas here as they are confirmed.
 */
export const serviceAreas: readonly ServiceArea[] = [
  { suburb: "Cowwarr", postcode: "3857", approved: true },
  { suburb: "Traralgon", postcode: "3844", approved: true },
  { suburb: "Morwell", postcode: "3840", approved: true },
  { suburb: "Glengarry", postcode: "3854", approved: true },
  { suburb: "Toongabbie", postcode: "3856", approved: true },
  { suburb: "Tyers", postcode: "3844", approved: true },
  { suburb: "Heyfield", postcode: "3858", approved: true },
  { suburb: "Tinamba", postcode: "3859", approved: true },
  { suburb: "Maffra", postcode: "3860", approved: true },
];

export const approvedAreas = serviceAreas.filter((a) => a.approved);

/**
 * Feature availability. Anything `false` must never look like a live service:
 * its entry points lead to an honest "coming soon" page and collect no data.
 */
export const features = {
  onlineOrdering: false,
  subscriptions: false,
  gumClubSignup: false,
  accounts: false,
  payments: false,
  legalPagesApproved: false,
} as const;

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
