import Link from "next/link";
import { HeroSlider } from "@/components/HeroSlider";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { SectionHead } from "@/components/PageHero";
import {
  Stats, AboutSection, ServicesSection, IndustriesSection, TechSection, SolutionsSection,
  ProcessSection, WhySection, InsightsSection, CtaSection, TechMarquee, EngagementSection,
  PromoBanner, HomeFaqSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <div id="overview" />
      <Stats />
      <TechMarquee />
      <AboutSection />
      <ServicesSection limit={9} />
      <IndustriesSection />
      <TechSection />
      <SolutionsSection />
      <PromoBanner />
      <ProcessSection />

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <SectionHead id="work-title" title="Portfolio and case studies" lede="A look at the kinds of products we design and build." action={<Link href="/portfolio" className="btn btn--ghost">Full portfolio</Link>} />
          <PortfolioGrid />
        </div>
      </section>

      <WhySection />
      <EngagementSection />
      <Testimonials />
      <InsightsSection />
      <HomeFaqSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
