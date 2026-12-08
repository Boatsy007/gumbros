"use server";

import { formatPrice } from "@/config/business";
import { bookingEmail, bookingEnabled } from "@/lib/booking-config";
import { checkCoverage } from "@/lib/coverage";
import { quote, type BookingChoice } from "@/lib/pricing";

export type BookingResult = { ok: true; reference: string } | { ok: false; error: string };

const clean = (v: FormDataEntryValue | null, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitBooking(formData: FormData): Promise<BookingResult> {
  if (!bookingEnabled) return { ok: false, error: "Online booking isn't open yet." };

  // Honeypot: real people never fill this hidden field.
  if (clean(formData.get("company"))) return { ok: true, reference: "GB-000000" };

  const kind = clean(formData.get("kind"));
  const choice: BookingChoice | null =
    kind === "one-off"
      ? { kind, quantity: Number(clean(formData.get("quantity"))) }
      : kind === "weekly"
        ? { kind, planId: clean(formData.get("planId")) }
        : null;
  const q = choice && quote(choice);
  if (!q) return { ok: false, error: "Please choose your firewood." };

  const suburb = clean(formData.get("suburb"), 80);
  const coverage = checkCoverage(suburb);
  if (coverage.status !== "covered") return { ok: false, error: "We can't confirm delivery to that suburb yet." };

  const street = clean(formData.get("street"), 160);
  const name = clean(formData.get("name"), 100);
  const phone = clean(formData.get("phone"), 30);
  const email = clean(formData.get("email"), 160);
  const notes = clean(formData.get("notes"), 1000);

  if (!street) return { ok: false, error: "Please enter your street address." };
  if (!name) return { ok: false, error: "Please enter your name." };
  if (!/^[+\d][\d\s()-]{7,}$/.test(phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };

  const reference = `GB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const price = `${formatPrice(q.amount)}${q.cadence === "week" ? " per week" : ""} (AUD incl. GST)`;
  const rows: [string, string][] = [
    ["Reference", reference],
    ["Order", `${q.title}: ${q.detail}`],
    ["Price", price],
    ["Delivery", q.deliveryNote],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Address", `${street}, ${coverage.matches.map((m) => `${m.suburb} VIC ${m.postcode}`).join(" / ")}`],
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
