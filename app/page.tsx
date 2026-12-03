import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { Services } from "@/components/sections/Services";
import { StatsBand } from "@/components/sections/StatsBand";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Premium digital agency`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />
      {/* trusted-by logo strip */}
      <LogoMarquee />
      {/* 3. Services grid */}
      <Services />
      {/* 4. Stats band */}
      <StatsBand />
      {/* 5. Featured work / case studies */}
      <FeaturedWork />
      {/* 6. Process */}
      <Process />
      {/* 7. Testimonials */}
      <Testimonials />
      {/* 8. CTA banner */}
      <CtaBanner />
      {/* 9. Footer rendered in root layout */}
    </>
  );
}
