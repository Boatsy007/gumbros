/**
 * Gippsland Firewood central configuration.
 *
 * Every business fact, price and availability flag on the site comes from here.
 * Change values here only. Never hardcode prices or coverage in components.
 *
 * All prices are Australian dollars (AUD), GST inclusive, with free delivery
 * to approved service areas. Red gum is sold by the cubic metre (m³):
 * as a one-off order, or as a five-month Winter 2027 monthly subscription.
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

export const currency = { code: "AUD", gstInclusive: true, gstRate: 0.1 } as const;

/** Gum Club: a free mailing list for members-only deals. Benefits unchanged pending owner review. */
export const gumClub = {
  name: "The Gum Club",
  freeToJoin: true,
  benefits: [
    "Members-only deals and discounts, sent to you first.",
    "Firewood news and winter tips by email. Unsubscribe any time.",
  ],
  joinPath: "/gum-club",
} as const;

export type Product = {
  id: "1m3" | "2m3" | "3m3";
  /** Cubic metres of red gum per delivery. */
  m3: 1 | 2 | 3;
  name: string;
  /** Standard one-off price, AUD incl. GST and delivery. */
  price: number;
  /** Price per monthly delivery on the winter subscription. */
  subscriptionPrice: number;
  /** One-off price during the early bird promotion. */
  earlyBirdPrice: number;
  /** Real photograph of this quantity, shown only once supplied (see assets.manifest.json). */
  image: string;
};

/** Red gum by the cubic metre. Savings are always derived, never typed in. */
export const products: readonly Product[] = [
  { id: "1m3", m3: 1, name: "1 Cubic Metre", price: 297, subscriptionPrice: 267, earlyBirdPrice: 247, image: "/images/products/1m3.jpg" },
  { id: "2m3", m3: 2, name: "2 Cubic Metres", price: 547, subscriptionPrice: 517, earlyBirdPrice: 497, image: "/images/products/2m3.jpg" },
  { id: "3m3", m3: 3, name: "3 Cubic Metres", price: 777, subscriptionPrice: 747, earlyBirdPrice: 727, image: "/images/products/3m3.jpg" },
];
export type ProductId = Product["id"];
export const unitPrice = products[0]!.price;
/** Saving vs buying the same number of single cubic metres. */
export const bulkSaving = (p: Product) => p.m3 * unitPrice - p.price;
export const lowestPrice = Math.min(...products.map((p) => p.price));

/** Delivery months for Winter 2027 (one-off orders choose one; subscriptions get all five). */
export const deliveryPeriods = [
  { id: "2027-04", label: "April 2027" },
  { id: "2027-05", label: "May 2027" },
  { id: "2027-06", label: "June 2027" },
  { id: "2027-07", label: "July 2027" },
  { id: "2027-08", label: "August 2027" },
] as const;
export type DeliveryPeriodId = (typeof deliveryPeriods)[number]["id"];

/** Five-month winter subscription: one delivery a month, April to August 2027. Never renews automatically. */
export const subscription = {
  name: "Monthly Winter Subscription",
  season: "Winter 2027",
  months: deliveryPeriods.map((d) => d.id),
  deliveries: deliveryPeriods.length,
  firstMonth: "April 2027",
  lastMonth: "August 2027",
  autoRenews: false,
  /**
   * DRAFT payment schedule, awaiting owner approval (docs/subscription-terms-draft.md).
   * Card saved at sign-up, nothing charged until 1 April 2027, then one charge a month
   * for five months; the subscription is set to end after the fifth charge.
   */
  firstChargeAt: "2027-04-01T00:00:00+11:00",
  endsAt: "2027-08-02T00:00:00+10:00",
  /** Sign-ups close before the first charge so every subscriber gets all five deliveries. */
  signupClosesAt: "2027-03-29T00:00:00+11:00",
} as const;
export const subscriptionDiscount = (p: Product) => p.price - p.subscriptionPrice;
export const subscriptionTotal = (p: Product) => p.subscriptionPrice * subscription.deliveries;
export const subscriptionSeasonSaving = (p: Product) => subscriptionDiscount(p) * subscription.deliveries;

/**
 * Winter 2027 early bird. One-off orders only; not combinable with the subscription.
 * The cap counts successfully paid orders (plus checkouts in progress, which hold
 * a place for at most 35 minutes). It's enforced on the server, so it closes itself.
 */
export const earlyBird = {
  enabled: true,
  name: "Winter 2027 Early Bird",
  cap: 100,
  headline: "Get winter sorted. Save $50.",
  copy: "Order your winter firewood early and save $50 on any one-off delivery. Limited to our first 100 early bird orders.",
  bar: "Winter 2027 early bird sale: save $50 on your firewood. First 100 orders only.",
} as const;
export const earlyBirdSaving = (p: Product) => p.price - p.earlyBirdPrice;

/** Season dates. Update each year. */
export const season = {
  name: "Winter 2027",
  firstDeliveries: "April 2027",
  lastDeliveries: "August 2027",
};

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
  accounts: false,
  legalPagesApproved: false,
  /**
   * Subscription payment and cancellation terms are a draft awaiting owner approval
   * (docs/subscription-terms-draft.md). While false, subscription checkout runs only
   * with Stripe test keys and never with live keys.
   */
  subscriptionTermsApproved: false,
} as const;

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
