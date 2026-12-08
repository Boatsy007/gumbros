import "server-only";

/**
 * Online booking requests are emailed to the business via Resend.
 * They switch on only when all three are set in Vercel → Settings → Environment Variables.
 */
export const bookingEmail = {
  apiKey: process.env.RESEND_API_KEY,
  to: process.env.BOOKING_TO_EMAIL,
  from: process.env.BOOKING_FROM_EMAIL,
};

export const bookingEnabled = Boolean(bookingEmail.apiKey && bookingEmail.to && bookingEmail.from);
