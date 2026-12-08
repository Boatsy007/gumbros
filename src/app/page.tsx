import { DeliveryAreas } from "@/components/DeliveryAreas";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { FirewoodOptions } from "@/components/FirewoodOptions";
import { Footer } from "@/components/Footer";
import { GumClub } from "@/components/GumClub";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Promo } from "@/components/Promo";
import { StructuredData } from "@/components/StructuredData";
import { WeeklyPlans } from "@/components/WeeklyPlans";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <FirewoodOptions />
        <WeeklyPlans />
        <GumClub />
        <Promo />
        <HowItWorks />
        <DeliveryAreas />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StructuredData />
    </>
  );
}
