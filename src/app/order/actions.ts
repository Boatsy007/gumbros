"use server";

import { headers } from "next/headers";
import { looksLikeBot, rateLimited } from "@/lib/form-utils";
import { paymentsEnabled, subscriptionCheckoutEnabled } from "@/lib/server/config";
import { getDeps } from "@/lib/server/deps";
import { createOrder, parseOrderInput, type FieldErrors } from "@/lib/server/orders";

export type CheckoutState =
  | { status: "idle" }
  | { status: "error"; message: string; errors?: FieldErrors }
  | { status: "price_changed"; earlyBird: boolean; message: string }
  | { status: "redirect"; url: string };

/** Validates everything on the server, creates the order and returns the Stripe Checkout URL. */
export async function startCheckout(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  if (looksLikeBot(formData)) return { status: "error", message: "Something went wrong. Please try again." };
  if (await rateLimited("checkout")) return { status: "error", message: "Too many attempts. Please wait a few minutes and try again." };

  const deps = paymentsEnabled ? await getDeps() : null;
  if (!deps) return { status: "error", message: "Online ordering isn't open yet. Nothing has been charged." };

  const raw = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]));
  const parsed = parseOrderInput(raw);
  if (!parsed.ok) return { status: "error", message: "Please check the highlighted details.", errors: parsed.errors };
  if (parsed.input.purchase === "subscription" && !subscriptionCheckoutEnabled) {
    return { status: "error", message: "Winter subscriptions open soon. You can place a one-off order now." };
  }

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  const result = await createOrder(deps, parsed.input, `${proto}://${host}`);

  if (result.ok) return { status: "redirect", url: result.url };
  if (result.code === "price_changed") return { status: "price_changed", earlyBird: result.earlyBird, message: result.message };
  return { status: "error", message: result.message };
}
