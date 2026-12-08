import { Compare } from "@/components/Compare";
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
import { MobileBookBar } from "@/components/MobileBookBar";
import { TrustStrip } from "@/components/TrustStrip";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <FirewoodOptions />
        <WeeklyPlans />
        <GumClub />
        <Promo />
        <HowItWorks />
        <DeliveryAreas />
        <Compare />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBookBar />
      <StructuredData />
    </>
  );
}
