import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CtaSection } from "@/components/sections";
import { industries } from "@/data/industries";

export const metadata = pageMeta({ title: "Industries we serve", path: "/industries", description: "Software solutions for 25 industries including healthcare, education, finance, retail, manufacturing, logistics, jewellery and government." });

export default function IndustriesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }]} title="Software for the way your industry works" lede="Twenty-five sectors, each with its own workflows, regulations and customers. Choose yours to see how we help." />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container grid grid--services">
          {industries.map((x) => (
            <article key={x.slug} className="card">
              <span className="icon3d icon3d--sm" aria-hidden="true"><span className="icon3d__face"><Icon name={x.icon} size={18} /></span></span>
              <h3><Link href={`/industries/${x.slug}`} className="stretched">{x.title}</Link></h3>
              <p>{x.summary}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
