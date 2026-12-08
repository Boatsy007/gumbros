import "server-only";
import { getDb } from "./db";
import { sendOrderConfirmation } from "./email";
import type { Deps } from "./orders";
import { getGateway } from "./payments";

/** Live dependencies, or null when the database or Stripe isn't configured. */
export async function getDeps(): Promise<Deps | null> {
  const gateway = getGateway();
  const sql = gateway ? await getDb() : null;
  if (!gateway || !sql) return null;
  return { sql, gateway, sendConfirmation: sendOrderConfirmation };
}
