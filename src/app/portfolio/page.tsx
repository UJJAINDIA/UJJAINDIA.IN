import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { PageArt } from "@/components/PageArt";
import { liveProjects } from "@/lib/live";
import { PHP_MODE } from "@/lib/php";
import { PhpPortfolioGrid } from "@/components/PhpLive";

export const revalidate = 300;

export const metadata = pageMeta({ title: "Portfolio and case studies", path: "/portfolio", description: "Examples of the web, mobile, enterprise, SaaS, AI and e-commerce products UJJAINDIA designs and builds." });

export default async function PortfolioPage() {
  const live = await liveProjects();
  return (
    <>
      <PageHero crumbs={[{ name: "Portfolio", path: "/portfolio" }]} title="Portfolio and case studies" lede="Filter by category to see the kinds of products we build, the problems they solve and the technology behind them."  aside={<PageArt seed="portfolio" icon="layers" labels={["Web apps", "Mobile", "ERP"]} variant="service" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">{PHP_MODE ? <PhpPortfolioGrid /> : <PortfolioGrid live={live} />}</div>
      </section>
    </>
  );
}
