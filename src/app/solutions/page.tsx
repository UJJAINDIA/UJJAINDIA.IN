import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SolutionsSection } from "@/components/sections";
import { PageArt } from "@/components/PageArt";
import { DeliverySteps, DetailBanner } from "@/components/DetailBlocks";
import { FaqList } from "@/components/FaqList";
import { faqs } from "@/data/faqs";
import { SectionHead as SH } from "@/components/PageHero";

export const metadata = pageMeta({ title: "Business software solutions", path: "/solutions", description: "ERP, CRM, HRM, finance, inventory, POS, e-commerce, SaaS, booking, LMS, business intelligence and AI automation solutions from UJJAINDIA." });

export default function SolutionsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Solutions", path: "/solutions" }]} title="Solutions you can launch in weeks" lede="Each solution starts from a proven foundation and is tailored to your workflows, branding and integrations." aside={<PageArt seed="solutions" icon="boxes" labels={["ERP", "CRM", "POS"]} variant="solution" />} />
      <SolutionsSection />
      <section className="section section--mist">
        <div className="container">
          <SH title="From demo to go-live" lede="Each solution is configured to your process before launch." />
          <DeliverySteps />
        </div>
      </section>
      <section className="section">
        <div className="container hfaq">
          <div><SH title="Before you decide" lede="Quick answers about cost, time and ownership." /></div>
          <FaqList items={faqs.slice(2, 2+3)} />
        </div>
      </section>
      <DetailBanner title="Want to see a solution in action?" text="Book a walkthrough using examples from your own business." chips={["ERP", "CRM", "HRM", "POS", "LMS"]} cta="Request a demo" href="/contact?intent=demo#enquiry" />
    </>
  );
}
