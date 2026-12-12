import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaSection } from "@/components/sections";

export const metadata = pageMeta({ title: "Portfolio and case studies", path: "/portfolio", description: "Examples of the web, mobile, enterprise, SaaS, AI and e-commerce products UJJAINDIA designs and builds." });

export default function PortfolioPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Portfolio", path: "/portfolio" }]} title="Portfolio and case studies" lede="Filter by category to see the kinds of products we build, the problems they solve and the technology behind them." />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container"><PortfolioGrid /></div>
      </section>
      <CtaSection />
    </>
  );
}
