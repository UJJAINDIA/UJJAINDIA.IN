import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { industries } from "@/data/industries";
import { IndustryVisual } from "@/components/IndustryVisual";
import { industryDetails } from "@/data/details/industries";
import { PageArt } from "@/components/PageArt";
import { DeliverySteps, DetailBanner } from "@/components/DetailBlocks";
import { FaqList } from "@/components/FaqList";
import { faqs } from "@/data/faqs";
import { SectionHead as SH } from "@/components/PageHero";

export const metadata = pageMeta({ title: "Industries we serve", path: "/industries", description: "Software solutions for 25 industries including healthcare, education, finance, retail, manufacturing, logistics, jewellery and government." });

export default function IndustriesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }]} title="Software for the way your industry works" lede="Twenty-five sectors, each with its own workflows, regulations and customers. Choose yours to see how we help." aside={<PageArt seed="industries" icon="building" labels={["Healthcare", "Manufacturing", "Retail"]} variant="industry" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container grid grid--services">
          {industries.map((x) => (
            <article key={x.slug} className="card card--ind">
              <IndustryVisual slug={x.slug} title={x.title} icon={x.icon} labels={(industryDetails[x.slug]?.useCases.map((u) => u.title) ?? x.solutions)} compact />
              <div className="card--ind__body">
                <h3><Icon name={x.icon} size={20} /><Link href={`/industries/${x.slug}`} className="stretched">{x.title}</Link></h3>
                <p>{x.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SH title="How we learn your industry" lede="We start with your operations, then shape software around them." />
          <DeliverySteps />
        </div>
      </section>
      <section className="section">
        <div className="container hfaq">
          <div><SH title="Before you decide" lede="Quick answers about cost, time and ownership." /></div>
          <FaqList items={faqs.slice(4, 4+3)} />
        </div>
      </section>
      <DetailBanner title="Your industry is not listed?" text="We work with many other sectors. Tell us how your business runs and we will show where software can help." chips={["25+ sectors", "Regional language apps", "Indian compliance"]} cta="Start a conversation" href="/contact?intent=project#enquiry" />
    </>
  );
}
