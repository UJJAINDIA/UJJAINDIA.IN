import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { AboutSection, ProcessSection, WhySection, Stats, EngagementSection, TechMarquee, OfficeBand } from "@/components/sections";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "About us", path: "/about", description: "UJJAINDIA is a software development and technology solutions company building intelligent, scalable and future-ready digital products." });

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", path: "/about" }]} title="Engineering tomorrow, one dependable system at a time." lede="We're a technology company that designs, builds and runs software for businesses across India and beyond." aside={<PageArt seed="about" icon="sparkles" labels={["Software company", "Pune, India", "Clients worldwide"]} variant="solution" />}>
        <div className="btn-row"><Link href="/team" className="btn btn--ghost">Meet the team</Link><Link href="/careers" className="btn btn--ghost">Careers</Link></div>
      </PageHero>
      <Stats />
      <TechMarquee />
      <AboutSection full />
      <WhySection />
      <EngagementSection />
      <ProcessSection />
      <OfficeBand />
    </>
  );
}
