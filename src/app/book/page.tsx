import type { Metadata } from "next";
import { BookingFlow } from "@/components/BookingFlow";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { bookingEnabled } from "@/lib/booking-config";
import { findBookableSuburb } from "@/lib/coverage";
import { choiceFromSelect } from "@/lib/pricing";
import { season } from "@/config/business";

export const metadata: Metadata = {
  title: "Sign up for winter firewood delivery",
  description: "Book premium red gum firewood delivered across Central Gippsland.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/book" },
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ select?: string | string[]; suburb?: string | string[]; every?: string | string[] }> }) {
  const { select, suburb, every } = await searchParams;
  const initialSuburb = findBookableSuburb((Array.isArray(suburb) ? suburb[0] : suburb) ?? "")?.suburb ?? "";
  const initial = choiceFromSelect(Array.isArray(select) ? select[0] : select, Array.isArray(every) ? every[0] : every);

  return (
    <>
      <Header />
      <main id="main" className="bg-cream py-12 sm:py-16">
        <div className="container-x">
          <p className="eyebrow text-gum">{season.name} sign-ups are open</p>
          <h1 className="mt-3 text-headline font-extrabold text-balance [font-stretch:92%]">Lock in your winter firewood.</h1>
          <p className="mt-4 max-w-2xl text-lg text-stone">Sign up now for guaranteed delivery from {season.firstDeliveries}. Weekly, fortnightly or monthly. Cancel anytime.</p>
          <div className="mt-10 sm:mt-12">
            <BookingFlow initial={initial} initialSuburb={initialSuburb} enabled={bookingEnabled} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
