import { Hero } from "@/components/sections/hero";
import { ServicesStrip } from "@/components/sections/services-strip";
import { MapSection } from "@/components/sections/map-section";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { ForBusiness } from "@/components/sections/for-business";
import { Audience } from "@/components/sections/audience";
import { Pricing } from "@/components/sections/pricing";
import { AppDownload } from "@/components/sections/app-download";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <MapSection />
      <Features />
      <HowItWorks />
      <ForBusiness />
      <Audience />
      <Pricing />
      <AppDownload />
      <Faq />
      <Cta />
    </>
  );
}
