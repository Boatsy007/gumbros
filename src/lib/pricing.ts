import {
  deliveryPeriods,
  products,
  subscription,
  unitPrice,
  type DeliveryPeriodId,
  type Product,
  type ProductId,
} from "@/config/business";

export type Purchase = "one-off" | "subscription";

export type Quote = {
  product: Product;
  purchase: Purchase;
  earlyBird: boolean;
  /** Price charged per delivery, AUD incl. GST and delivery. */
  perDelivery: number;
  deliveries: number;
  /** Total for the order (one-off) or the whole five-month season (subscription). */
  total: number;
  /** GST contained in `total` (1/11 of a GST-inclusive price). */
  gst: number;
  /** What the same wood costs at standard one-off prices. */
  standardTotal: number;
  /** Total saving vs `standardTotal`. */
  saving: number;
  /** Saving vs buying the same volume as single cubic metres (one-off only). */
  bulkSaving: number;
  title: string;
};

export const isProductId = (v: unknown): v is ProductId => products.some((p) => p.id === v);
export const isPurchase = (v: unknown): v is Purchase => v === "one-off" || v === "subscription";
export const isDeliveryPeriod = (v: unknown): v is DeliveryPeriodId => deliveryPeriods.some((d) => d.id === v);
export const periodLabel = (id: string) => deliveryPeriods.find((d) => d.id === id)?.label ?? id;

/** GST included in a GST-inclusive amount, to the cent. */
export const gstOf = (amount: number) => Math.round((amount / 11) * 100) / 100;
export const toCents = (amount: number) => Math.round(amount * 100);

/**
 * The single source of truth for every price. Used by the page for display and
 * re-run on the server before an order or payment is created.
 * Early bird applies to one-off orders only and never combines with the subscription.
 */
export function quote(productId: string, purchase: Purchase, earlyBirdAvailable: boolean): Quote | null {
  const product = products.find((p) => p.id === productId);
  if (!product) return null;

  if (purchase === "subscription") {
    const deliveries = subscription.deliveries;
    const total = product.subscriptionPrice * deliveries;
    const standardTotal = product.price * deliveries;
    return {
      product,
      purchase,
      earlyBird: false,
      perDelivery: product.subscriptionPrice,
      deliveries,
      total,
      gst: gstOf(total),
      standardTotal,
      saving: standardTotal - total,
      bulkSaving: 0,
      title: `${product.name}, monthly for ${subscription.season}`,
    };
  }

  const earlyBird = earlyBirdAvailable;
  const perDelivery = earlyBird ? product.earlyBirdPrice : product.price;
  return {
    product,
    purchase,
    earlyBird,
    perDelivery,
    deliveries: 1,
    total: perDelivery,
    gst: gstOf(perDelivery),
    standardTotal: product.price,
    saving: product.price - perDelivery,
    bulkSaving: product.m3 * unitPrice - product.price,
    title: `${product.name}, one-off delivery${earlyBird ? " (early bird)" : ""}`,
  };
}
