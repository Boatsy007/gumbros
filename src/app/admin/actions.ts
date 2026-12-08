"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { rateLimited } from "@/lib/form-utils";
import { endAdminSession, passwordMatches, requireAdmin, startAdminSession } from "@/lib/server/admin-auth";
import { getDeps } from "@/lib/server/deps";
import { cancelSubscriptionOrder, reconcileSession, refundOrder } from "@/lib/server/orders";

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  if (await rateLimited("admin-login")) return { error: "Too many attempts. Wait 10 minutes." };
  const password = typeof formData.get("password") === "string" ? (formData.get("password") as string) : "";
  if (!passwordMatches(password)) return { error: "Incorrect password." };
  await startAdminSession();
  redirect("/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin/login");
}

export type ActionResult = { ok?: boolean; message?: string };

async function withDeps<T>(fn: (deps: NonNullable<Awaited<ReturnType<typeof getDeps>>>) => Promise<T>) {
  await requireAdmin();
  const deps = await getDeps();
  if (!deps) throw new Error("Payments are not configured");
  return fn(deps);
}

const idOf = (f: FormData) => String(f.get("orderId") ?? "");

export async function refundAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  if (formData.get("confirm") !== "REFUND") return { ok: false, message: 'Type REFUND to confirm.' };
  const r = await withDeps((d) => refundOrder(d, idOf(formData))).catch((e: Error) => ({ ok: false, message: e.message }));
  revalidatePath("/admin");
  return r;
}

export async function cancelSubscriptionAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  if (formData.get("confirm") !== "CANCEL") return { ok: false, message: 'Type CANCEL to confirm.' };
  const r = await withDeps((d) => cancelSubscriptionOrder(d, idOf(formData))).catch((e: Error) => ({ ok: false, message: e.message }));
  revalidatePath("/admin");
  return r;
}

export async function reconcileAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const session = String(formData.get("sessionId") ?? "");
  const r = await withDeps(async (d) => {
    const o = await reconcileSession(d, session);
    return { ok: true, message: o ? `Status from Stripe: ${o.status}` : "Order not found." };
  }).catch((e: Error) => ({ ok: false, message: e.message }));
  revalidatePath("/admin");
  return r;
}
