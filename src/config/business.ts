/**
 * Gippsland Firewood central configuration.
 *
 * Every business fact, price and availability flag on the site comes from here.
 * Change values here only — never hardcode prices or coverage in components.
 *
 * All prices are Australian dollars (AUD), GST inclusive.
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
  /** Postal address for privacy requests and draw correspondence. */
  postalAddress: null as string | null,
  /** Social profiles — add only real, confirmed accounts. */
  social: [] as { label: string; href: string }[],
};

export const currency = { code: "AUD", gstInclusive: true } as const;

/** One-off delivery pricing. */
export const oneOff = {
  id: "one-off",
  name: "One-off delivery",
  pricePerCubicMetre: 257,
  unit: "loose cubic metre",
  summary: "Order premium red gum whenever you need it.",
  /** Loose cubic metres a customer can book online in one order. Adjust to match what a truck can carry. */
  quantities: [1, 2, 3, 4, 5],
} as const;

/** Gum Club membership. */
export const gumClub = {
  name: "The Gum Club",
  /** No public membership price is displayed. Delivery is free for members, weekly and one-off. */
  deliveryFee: 0,
  benefits: [
    "Members-only deals and discounts, sent to you first.",
    "Free delivery on weekly plans and one-off loads, within eligible service areas.",
    "Entry into our monthly draw, every month of winter, subject to the promotional terms.",
  ],
  includedInWeeklyPlans: true,
  /** Anyone can also join on its own at /gum-club. */
  joinPath: "/gum-club",
} as const;

export type WeeklyPlan = {
  id: string;
  name: string;
  kgPerWeek: number;
  weeklyPrice: number;
  tagline: string;
  /** Real photograph of this plan's weekly quantity (see assets.manifest.json). */
  image: string;
};

/** Weekly subscription plans. Prices include Gum Club membership (not charged separately). */
export const weeklyPlans: readonly WeeklyPlan[] = [
  { id: "light-heat", name: "Light Heat", kgPerWeek: 75, weeklyPrice: 62, tagline: "Cosy nights and weekend fires.", image: "/images/plans/light-heat.jpg" },
  { id: "toasty-home", name: "Toasty Home", kgPerWeek: 150, weeklyPrice: 97, tagline: "The everyday winter warmer.", image: "/images/plans/toasty-home.jpg" },
  { id: "full-gum", name: "Full Gum", kgPerWeek: 200, weeklyPrice: 127, tagline: "For homes that live by the fire.", image: "/images/plans/full-gum.jpg" },
  { id: "absolute-unit", name: "Absolute Unit", kgPerWeek: 300, weeklyPrice: 187, tagline: "For absolute units. You know who you are.", image: "/images/plans/absolute-unit.jpg" },
];

export const weeklyPlanInclusions = [
  "Premium red gum firewood",
  "Free weekly delivery",
  "Gum Club membership",
  "Entry into the monthly winter draw, subject to the promotional terms",
] as const;

export const lowestWeeklyPrice = Math.min(...weeklyPlans.map((p) => p.weeklyPrice));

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
 * Gum Club monthly winter draw. Fill in the nulls before promoting the draw;
 * the draw terms page shows "[to be confirmed]" for anything still null.
 */
export const draw = {
  name: "Gum Club Winter Draw",
  /** Winter months in which a draw is held. */
  months: ["June", "July", "August"],
  /** Year of the winter season the draws run in. */
  season: 2027 as number,
  /** e.g. "1 cubic metre of premium red gum firewood, delivered" */
  prize: null as string | null,
  /** Retail value of each monthly prize in AUD, incl. GST. */
  prizeValue: null as number | null,
  /** e.g. "the first business day of the following month at 12pm AEST" */
  drawTiming: null as string | null,
  /** Address where the draws are conducted. */
  drawLocation: null as string | null,
  /** Permit numbers, if any state permit is required. */
  permits: null as string | null,
  winnersPerDraw: 1,
  minimumAge: 18,
  /** Days a winner has to claim before a redraw. */
  claimDays: 14,
};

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
  /** Monthly giveaway terms must be approved before launch. */
  giveawayTermsApproved: false,
  legalPagesApproved: false,
} as const;

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
