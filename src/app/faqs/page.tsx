import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/data/faqs";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Frequently asked questions", path: "/faqs", description: "Answers to common questions about working with UJJAINDIA: costs, timelines, ownership, support and technology." });



export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero crumbs={[{ name: "FAQs", path: "/faqs" }]} title="Frequently asked questions" lede="Straight answers to what clients ask us most."  aside={<PageArt seed="faqs" icon="puzzle" labels={["Cost", "Timelines", "Ownership"]} variant="service" />} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <p className="section-lede" style={{ marginTop: 40 }}>Didn&apos;t find your answer? <Link href="/contact#enquiry" className="text-link" style={{ marginTop: 0 }}>Ask us directly</Link></p>
        </div>
      </section>
    </>
  );
}
