import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValuePropSection } from "@/components/sections/ValuePropSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { JsonLd, buildFaqJsonLd } from "@/components/seo/JsonLd";
import { homepageFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "SolvikaSpace — Solusi Digital untuk Bisnis yang Terus Berkembang",
  description:
    "Partner teknologi untuk pembuatan website, sistem informasi, custom software, optimasi SEO & GEO (AI search), dan penyelesaian masalah IT bisnis hingga tuntas.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(homepageFaqs)} />
      <HeroSection />
      <ValuePropSection />
      <ServicesSection />
      <WhyChooseSection />
      <PortfolioSection />
      <ProductsSection />
      <WorkflowSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
