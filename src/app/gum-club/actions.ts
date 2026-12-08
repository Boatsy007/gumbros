"use server";

import { gumClub } from "@/config/business";
import { bookingEmail, bookingEnabled } from "@/lib/booking-config";
import { findBookableSuburb } from "@/lib/coverage";
import { clean, emailTable, looksLikeBot, rateLimited, validEmail, validPhone } from "@/lib/form-utils";

export type JoinResult = { ok: true } | { ok: false; error: string };

export async function joinGumClub(formData: FormData): Promise<JoinResult> {
  if (!bookingEnabled) return { ok: false, error: `Joining ${gumClub.name} online isn't open yet.` };
  if (looksLikeBot(formData)) return { ok: true };
  if (await rateLimited("gum-club")) return { ok: false, error: "Too many requests. Please try again a bit later." };

  const name = clean(formData.get("name"), 100);
  const email = clean(formData.get("email"), 160);
  const phone = clean(formData.get("phone"), 30);
  const suburbInput = clean(formData.get("suburb"), 80);
  const consent = formData.get("consent") === "yes";

  if (!name) return { ok: false, error: "Please enter your name." };
  if (!validEmail(email)) return { ok: false, error: "Please enter a valid email address." };
  if (phone && !validPhone(phone)) return { ok: false, error: "Please enter a valid mobile number, or leave it blank." };
  if (!suburbInput) return { ok: false, error: "Please enter your suburb." };
  if (!consent) return { ok: false, error: "Please tick the box so we can send you member deals." };

  const area = findBookableSuburb(suburbInput);
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Mobile", phone || "—"],
    ["Suburb", area ? `${area.suburb} VIC ${area.postcode}` : `${suburbInput} (outside current delivery areas)`],
    ["Marketing consent", `Yes, given ${new Date().toISOString()}`],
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
        subject: `New ${gumClub.name} member: ${name}`,
        ...emailTable(rows),
      }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "We couldn't send that just now. Please try again shortly." };
  }
  if (!res.ok) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true };
}
