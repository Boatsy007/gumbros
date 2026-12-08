"use server";

import { formatPrice } from "@/config/business";
import { bookingEmail, bookingEnabled } from "@/lib/booking-config";
import { headers } from "next/headers";
import { findBookableSuburb } from "@/lib/coverage";
import { quote, type BookingChoice } from "@/lib/pricing";

export type BookingResult = { ok: true; reference: string } | { ok: false; error: string };

const clean = (v: FormDataEntryValue | null, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Best-effort per-instance rate limit. Add Vercel BotID / Turnstile for stronger protection at scale.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const newReference = () => `GB-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;

export async function submitBooking(formData: FormData): Promise<BookingResult> {
  if (!bookingEnabled) return { ok: false, error: "Online booking isn't open yet." };

  // Honeypot and minimum fill time: real people never fill the hidden field or submit within 3 seconds.
  const startedAt = Number(clean(formData.get("t")));
  if (clean(formData.get("company")) || !startedAt || Date.now() - startedAt < 3000) {
    return { ok: true, reference: newReference() };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return { ok: false, error: "Too many booking requests. Please try again a bit later." };

  const kind = clean(formData.get("kind"));
  const choice: BookingChoice | null =
    kind === "one-off"
      ? { kind, quantity: Number(clean(formData.get("quantity"))) }
      : kind === "weekly"
        ? { kind, planId: clean(formData.get("planId")) }
        : null;
  const q = choice && quote(choice);
  if (!q) return { ok: false, error: "Please choose your firewood." };

  const area = findBookableSuburb(clean(formData.get("suburb"), 80));
  if (!area) return { ok: false, error: "Please choose your suburb from our delivery areas." };

  const street = clean(formData.get("street"), 160);
  const name = clean(formData.get("name"), 100);
  const phone = clean(formData.get("phone"), 30);
  const email = clean(formData.get("email"), 160);
  const notes = clean(formData.get("notes"), 1000);

  if (!street) return { ok: false, error: "Please enter your street address." };
  if (!name) return { ok: false, error: "Please enter your name." };
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(phone) || digits.length < 8 || digits.length > 12) {
    return { ok: false, error: "Please enter a valid phone number." };
  }
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const reference = newReference();
  const price = `${formatPrice(q.amount)}${q.cadence === "week" ? " per week" : ""} (AUD incl. GST)`;
  const rows: [string, string][] = [
    ["Reference", reference],
    ["Order", `${q.title}: ${q.detail}`],
    ["Price", price],
    ["Delivery", q.deliveryNote],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Address", `${street}, ${area.suburb} VIC ${area.postcode}`],
    ["Unloading / notes", notes || "—"],
  ];

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${bookingEmail.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: bookingEmail.from,
        to: [bookingEmail.to],
        reply_to: email,
        subject: `New booking request ${reference}: ${q.title}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>`,
      }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "We couldn't send your booking just now. Please try again shortly." };
  }

  if (!res.ok) return { ok: false, error: "Something went wrong sending your booking. Please try again." };
  return { ok: true, reference };
}
