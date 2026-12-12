import Link from "next/link";
import { HeroScene } from "@/components/HeroScene";
import { Magnetic } from "@/components/Magnetic";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { SectionHead } from "@/components/PageHero";
import { Split } from "@/components/Split";
import {
  Stats, AboutSection, ServicesSection, IndustriesSection, TechSection, SolutionsSection,
  ProcessSection, WhySection, InsightsSection, CtaSection, TechMarquee, EngagementSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__tag">Engineering Tomorrow. Building Digital Excellence.</p>
            <Split as="h1" id="hero-title" className="hero__title" text="Transforming Ideas Into Powerful Digital Solutions." />
            <p className="hero__lede">
              We engineer intelligent software, scalable digital platforms and next-generation technology solutions that help businesses innovate, automate and grow.
            </p>
            <div className="btn-row">
              <Magnetic><Link href="/services" className="btn btn--red btn--lg">Explore our services</Link></Magnetic>
              <Link href="/contact?intent=project#enquiry" className="btn btn--ghost btn--lg">Start your project</Link>
            </div>
          </div>
          <HeroScene />
        </div>
        <a href="#overview" className="scroll-cue" aria-label="Scroll to the next section">
          <span className="scroll-cue__track" aria-hidden="true"><span /></span>
        </a>
      </section>

      <div id="overview" />
      <Stats />
      <TechMarquee />
      <AboutSection />
      <ServicesSection limit={9} />
      <IndustriesSection />
      <TechSection />
      <SolutionsSection />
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
      <CtaSection />
      <ContactSection />
    </>
  );
}
