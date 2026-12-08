import "server-only";
import { headers } from "next/headers";

export const clean = (v: FormDataEntryValue | null, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const validEmail = (email: string) => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);

export function validPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return /^[+\d\s()-]+$/.test(phone) && digits.length >= 8 && digits.length <= 12;
}

/** Honeypot and minimum fill time: real people never fill the hidden field or submit within 3 seconds. */
export function looksLikeBot(formData: FormData) {
  const startedAt = Number(clean(formData.get("t")));
  return Boolean(clean(formData.get("company"))) || !startedAt || Date.now() - startedAt < 3000;
}

// Best-effort per-instance rate limit. Add Vercel BotID / Turnstile for stronger protection at scale.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export async function rateLimited(scope: string) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export const emailTable = (rows: [string, string][]) => ({
  text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  html: `<table>${rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>`,
});
