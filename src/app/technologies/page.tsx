import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { TechLogo } from "@/components/TechLogo";
import { CheckList } from "@/components/sections";
import { techGroups } from "@/data/technologies";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Technologies", path: "/technologies", description: "The frontend, backend, database, cloud, AI, mobile and DevOps technologies UJJAINDIA uses to build reliable software." });

export default function TechPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Technologies", path: "/technologies" }]} title="The right tools for each job" lede="We pick mature, well-supported technology based on your requirements, team and budget, never on trend alone." aside={<PageArt seed="technologies" icon="cpu" labels={["React", "Node.js", "AWS"]} variant="service" />}>
        <div style={{ marginTop: 28, maxWidth: 560 }}>
          <CheckList items={["Long-term support and a large hiring pool", "Performance and security track record", "Fit with your existing systems"]} />
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container eco eco--full">
          {techGroups.map((g) => (
            <div key={g.name} className="eco__group">
              <h2 className="h3-like"><span>{g.name}</span></h2>
              <p>{g.summary}</p>
              <ul>
                {g.items.map((t) => (
                  <li key={t.name} className="eco__chip" tabIndex={0}><TechLogo tech={t} size={22} /><span>{t.name}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
