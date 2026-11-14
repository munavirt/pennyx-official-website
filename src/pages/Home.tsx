import { Hero } from "@/components/home/Hero";
import { BuySellServices } from "@/components/home/BuySellServices";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Showcase } from "@/components/home/Showcase";
import { WhyPennyX } from "@/components/home/WhyPennyX";
import { SupportedNetworks } from "@/components/home/SupportedNetworks";
import { Insights } from "@/components/home/Insights";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { FinalCta } from "@/components/home/FinalCta";

/** Homepage, in the agreed order. Navigation and footer come from SiteLayout. */
export function HomePage() {
  return (
    <>
      <Hero />
      <BuySellServices />
      <HowItWorks />
      <Showcase />
      <WhyPennyX />
      <SupportedNetworks />
      <Insights />
      <Faq />
      <Contact />
      <FinalCta />
    </>
  );
}
