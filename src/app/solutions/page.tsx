import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SolutionsSection, CtaSection } from "@/components/sections";

export const metadata = pageMeta({ title: "Business software solutions", path: "/solutions", description: "ERP, CRM, HRM, finance, inventory, POS, e-commerce, SaaS, booking, LMS, business intelligence and AI automation solutions from UJJAINDIA." });

export default function SolutionsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Solutions", path: "/solutions" }]} title="Solutions you can launch in weeks" lede="Each solution starts from a proven foundation and is tailored to your workflows, branding and integrations." />
      <SolutionsSection />
      <CtaSection />
    </>
  );
}
