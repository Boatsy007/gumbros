/**
 * Competitor facts for comparison content.
 *
 * RULES: every value must come from the competitor's own published page (or a
 * public directory listing where they have no site), with the source URL and the
 * date it was checked. Only list suppliers that publish their prices. Never estimate, never disparage. Re-check before each winter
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
    weeklyPlans: "By the truck or little truck. No regular delivery plans listed.",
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
];
