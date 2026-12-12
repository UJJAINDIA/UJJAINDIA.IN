import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { CheckList, OfficeBand } from "@/components/sections";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Careers", path: "/careers", description: "Build meaningful software with UJJAINDIA. See how we work and how to apply." });

export default function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", path: "/about" }, { name: "Careers", path: "/careers" }]} title="Build software that businesses rely on" lede="We look for engineers, designers and problem-solvers who care about craft and about the people who use what they build."  aside={<PageArt seed="careers" icon="briefcase" labels={["Engineering", "Design", "Pune office"]} variant="industry" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container detail">
          <div>
            <h2>What working here is like</h2>
            <CheckList items={["Real ownership of real products", "Senior engineers who review and mentor", "Modern tools and time to learn them", "Clear goals and honest feedback"]} />
          </div>
          <aside className="empty">
            <h2>No open roles right now</h2>
            <p>We aren&apos;t advertising specific positions at the moment, but we&apos;re always glad to hear from talented people. Introduce yourself and tell us what you&apos;d like to work on.</p>
            {site.email ? (
              <a href={`mailto:${site.email}?subject=Career%20enquiry`} className="btn btn--red">Email your CV</a>
            ) : (
              <Link href="/contact#enquiry" className="btn btn--red">Introduce yourself</Link>
            )}
          </aside>
        </div>
      </section>
      <OfficeBand />
    </>
  );
}
