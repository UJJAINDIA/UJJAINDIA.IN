import Link from "@/components/AppLink";
import { HeroSlider } from "@/components/HeroSlider";
import { liveProjects } from "@/lib/live";
import { PHP_MODE } from "@/lib/php";
import { PhpPortfolioGrid } from "@/components/PhpLive";

export const revalidate = 300;
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { SectionHead } from "@/components/PageHero";
import {
  Stats, AboutSection, ServicesSection, IndustriesSection, SolutionsSection,
  ProcessSection, WhySection, InsightsSection, TechMarquee, HomeFaqSection,
} from "@/components/sections";

export default async function Home() {
  const live = await liveProjects();
  return (
    <>
      <HeroSlider />

      <div id="overview" />
      <Stats />
      <TechMarquee />
      <AboutSection />
      <ServicesSection limit={6} />
      <IndustriesSection />
      <SolutionsSection variant="list" />
      <ProcessSection />

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <SectionHead id="work-title" title="Portfolio and case studies" lede="A look at the kinds of products we design and build." action={<Link href="/portfolio" className="btn btn--ghost">Full portfolio</Link>} />
          {PHP_MODE ? <PhpPortfolioGrid limit={3} /> : <PortfolioGrid live={live} limit={3} />}
        </div>
      </section>

      <WhySection />
      <Testimonials />
      <InsightsSection />
      <HomeFaqSection />
      <ContactSection />
    </>
  );
}
