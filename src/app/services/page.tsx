import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHead } from "@/components/PageHero";
import { ServiceCard, CtaSection } from "@/components/sections";
import { services, serviceGroups } from "@/data/services";

export const metadata = pageMeta({ title: "Software development services", path: "/services", description: "Custom software, web and mobile apps, AI, cloud, ERP, CRM, automation, cybersecurity and digital transformation services from UJJAINDIA." });

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Services", path: "/services" }]} title="Services built around your business" lede="From a single website to a company-wide ERP, one team handles strategy, design, engineering and support." />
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
      <CtaSection />
    </>
  );
}
