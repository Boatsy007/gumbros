import { earlyBird } from "@/config/business";
import { getDb } from "@/lib/server/db";
import { earlyBirdStatus } from "@/lib/server/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Genuine remaining early bird allocation, straight from paid and in-progress orders. */
export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  if (!earlyBird.enabled) return Response.json({ enabled: false, live: false, open: false }, { headers });
  const sql = await getDb().catch(() => null);
  if (!sql) return Response.json({ enabled: true, live: false, open: true, cap: earlyBird.cap }, { headers });
  const s = await earlyBirdStatus(sql);
  return Response.json({ enabled: true, live: true, open: s.open, cap: s.cap, remaining: s.remaining, held: s.held }, { headers });
}
