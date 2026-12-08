/**
 * Competitor facts for comparison content.
 *
 * RULES: every value must come from the competitor's own published page (or a
 * public directory listing where they have no site), with the source URL and the
 * date it was checked. Never estimate, never disparage. Re-check before each winter
 * and update `checkedOn`. Unknown = null, shown as "Not published".
 */

export type Competitor = {
  slug: string;
  name: string;
  base: string;
  /** Short, neutral description of what they offer, from their own words. */
  summary: string;
  smallestRedGumDelivery: string | null;
  redGumPrice: string | null;
  delivery: string | null;
  weeklyPlans: string;
  onlineOrdering: string;
  payment: string | null;
  hours: string | null;
  areas: string | null;
  sources: { label: string; url: string }[];
};

export const checkedOn = "2026-12-08";

export const competitors: Competitor[] = [
  {
    slug: "rosedale-firewood",
    name: "Rosedale Firewood",
    base: "Rosedale (2188 Princes Highway)",
    summary:
      "Sells several species by the truck, little truck or loader scoop, including red gum, grey box/red box, sugar gum and mixed species. Their site says the wood is grown in NSW and Queensland and brought to Gippsland.",
    smallestRedGumDelivery: "\"Little truck\" of red gum (6 loader scoops). Their site says deliveries are a minimum of a quarter truck.",
    redGumPrice: "$2,700 per truck (10.75 m³ bin capacity), or $1,020 per little truck.",
    delivery: "Full truck: included to 75 km from Rosedale, then $3 per extra km. Little truck: $3 per km.",
    weeklyPlans: "None listed",
    onlineOrdering: "Yes, online shop with checkout",
    payment: "Cash on delivery, direct deposit, or card over the phone with a 2.2% fee.",
    hours: "\"Off season, appointment only\" at time of checking.",
    areas: "Delivers by distance from Rosedale.",
    sources: [
      { label: "Rosedale Firewood: home page", url: "https://rosedalefirewood.com.au/" },
      { label: "Rosedale Firewood: red gum by truck", url: "https://rosedalefirewood.com.au/Wood-by-truck-Redgum-Free-Delivery-p455286260" },
      { label: "Rosedale Firewood: red gum by little truck", url: "https://rosedalefirewood.com.au/Wood-by-little-Truck-Redgum-p858105189" },
      { label: "Rosedale Firewood: wood by scoop", url: "https://rosedalefirewood.com.au/Wood-by-scoop-Local-Mixed-Species-p375599299" },
    ],
  },
  {
    slug: "aaa-firewood",
    name: "AAA Firewood",
    base: "Trafalgar East",
    summary:
      "Trades as AAA Firewood Sales and sells seasoned firewood across West Gippsland and the Latrobe Valley for heating, camping and pizza ovens. Their page is part of the Williams Septic Tanks website and doesn't name the species sold.",
    smallestRedGumDelivery: null,
    redGumPrice: null,
    delivery: null,
    weeklyPlans: "None listed",
    onlineOrdering: "No, phone orders",
    payment: null,
    hours: "Monday to Sunday, 8am to 5pm.",
    areas: "Lists around 50 towns across West Gippsland and the Latrobe Valley, including Traralgon, Morwell, Tyers, Toongabbie, Glengarry and Cowwarr.",
    sources: [
      { label: "AAA Firewood Sales: firewood page", url: "https://williamsseptictanks.com.au/firewood-sales-west-gippsland-and-latrobe-valley/" },
      { label: "Yellow Pages: AAA Firewood listing", url: "https://www.yellowpages.com.au/vic/trafalgar-east/aaa-firewood-12913246-listing.html" },
    ],
  },
  {
    slug: "yinnar-firewood-distributors",
    name: "Yinnar Firewood Distributors",
    base: "Yinnar area",
    summary:
      "Appears in Google Maps results as a firewood supplier. We couldn't find a website or published prices, so the best way to compare is to call them.",
    smallestRedGumDelivery: null,
    redGumPrice: null,
    delivery: null,
    weeklyPlans: "None found",
    onlineOrdering: "None found",
    payment: null,
    hours: null,
    areas: null,
    sources: [],
  },
];
