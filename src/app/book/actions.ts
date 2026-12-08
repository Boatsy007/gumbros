"use server";

import { formatPrice } from "@/config/business";
import { bookingEmail, bookingEnabled } from "@/lib/booking-config";
import { findBookableSuburb } from "@/lib/coverage";
import { clean, emailTable, looksLikeBot, rateLimited, validEmail, validPhone } from "@/lib/form-utils";
import { quote, type BookingChoice } from "@/lib/pricing";

export type BookingResult = { ok: true; reference: string } | { ok: false; error: string };

const newReference = () => `GF-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;

export async function submitBooking(formData: FormData): Promise<BookingResult> {
  if (!bookingEnabled) return { ok: false, error: "Online booking isn't open yet." };

  if (looksLikeBot(formData)) return { ok: true, reference: newReference() };
  if (await rateLimited("booking")) return { ok: false, error: "Too many booking requests. Please try again a bit later." };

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
  if (!validPhone(phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!validEmail(email)) {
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
        ...emailTable(rows),
      }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "We couldn't send your booking just now. Please try again shortly." };
  }

  if (!res.ok) return { ok: false, error: "Something went wrong sending your booking. Please try again." };
  return { ok: true, reference };
}
