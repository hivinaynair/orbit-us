import { ClosingCta } from "@/components/closing-cta";
import { Daily } from "@/components/daily";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Guru } from "@/components/guru";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Lenses } from "@/components/lenses";
import { Pricing } from "@/components/pricing";
import { Privacy } from "@/components/privacy";
import { QuickCheck } from "@/components/quick-check";
import { Science } from "@/components/science";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WaysToUse } from "@/components/ways-to-use";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <QuickCheck />
        <WaysToUse />
        <Daily />
        <HowItWorks />
        <Lenses />
        <Features />
        <Guru />
        <Science />
        <Privacy />
        <Pricing />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
