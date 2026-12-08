/** Site-level settings: URLs, navigation and indexing. */

const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || fromVercel || "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Indexing is OFF unless explicitly enabled for a confirmed production
 * deployment. Preview and development deployments are never indexable.
 */
export const allowIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  process.env.VERCEL_ENV === "production";

export const nav = [
  { label: "Firewood", href: "/#firewood" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Subscriptions", href: "/#subscriptions" },
  { label: "Gum Club", href: "/gum-club" },
  { label: "Delivery Areas", href: "/#delivery" },
  { label: "FAQs", href: "/#faq" },
] as const;

export const routes = {
  order: "/order",
  blog: "/blog",
  delivery: "/firewood-delivery",
  account: "/account",
  privacy: "/legal/privacy",
  terms: "/legal/terms",
  membershipTerms: "/legal/membership-terms",
} as const;

/** Builds an order URL that pre-selects a quantity and purchase type. */
export const orderHref = (product?: string, purchase?: "one-off" | "subscription") => {
  const q = new URLSearchParams();
  if (product) q.set("product", product);
  if (purchase) q.set("purchase", purchase);
  const qs = q.toString();
  return qs ? `${routes.order}?${qs}` : routes.order;
};
