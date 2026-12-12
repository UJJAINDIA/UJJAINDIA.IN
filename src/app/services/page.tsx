import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHead } from "@/components/PageHero";
import { ServiceCard } from "@/components/sections";
import { services, serviceGroups } from "@/data/services";
import { PageArt } from "@/components/PageArt";
import { DeliverySteps, DetailBanner } from "@/components/DetailBlocks";
import { FaqList } from "@/components/FaqList";
import { faqs } from "@/data/faqs";
import { SectionHead as SH } from "@/components/PageHero";

export const metadata = pageMeta({ title: "Software development services", path: "/services", description: "Custom software, web and mobile apps, AI, cloud, ERP, CRM, automation, cybersecurity and digital transformation services from UJJAINDIA." });

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Services", path: "/services" }]} title="Services built around your business" lede="From a single website to a company-wide ERP, one team handles strategy, design, engineering and support." aside={<PageArt seed="services" icon="layers" labels={["Web and mobile", "AI and cloud", "ERP and CRM"]} />} />
      {serviceGroups.map((g, i) => (
        <section key={g} className={`section${i % 2 ? " section--mist" : ""}`} aria-labelledby={`g-${i}`}>
          <div className="container">
            <SectionHead id={`g-${i}`} title={g} />
            <div className="grid grid--services">
              {services.filter((s) => s.group === g).map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      ))}
      <section className="section section--mist">
        <div className="container">
          <SH title="How every engagement works" lede="Four stages, with something you can review at the end of each." />
          <DeliverySteps />
        </div>
      </section>
      <section className="section">
        <div className="container hfaq">
          <div><SH title="Before you decide" lede="Quick answers about cost, time and ownership." /></div>
          <FaqList items={faqs.slice(0, 0+3)} />
        </div>
      </section>
      <DetailBanner title="Not sure which service you need?" text="Describe the problem. We will recommend the right mix of services and a sensible first step." chips={["Free consultation", "Written estimate", "NDA on request"]} cta="Get a free consultation" href="/contact?intent=consultation#enquiry" />
    </>
  );
}
