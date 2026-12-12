import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMeta({ title: "Frequently asked questions", path: "/faqs", description: "Answers to common questions about working with UJJAINDIA: costs, timelines, ownership, support and technology." });

const faqs = [
  { q: "How much does a software project cost?", a: "It depends on scope. A marketing website can take a few weeks, while an ERP rollout can take several months. After a short discovery call we give you a written estimate with clear assumptions." },
  { q: "How long does a typical project take?", a: "Most first releases ship in 6 to 16 weeks. We work in two-week sprints, so you see working software early and can adjust priorities as we go." },
  { q: "Who owns the code?", a: "You do. On final payment, full intellectual property and source code are transferred to you, along with documentation and access to every account we set up." },
  { q: "Do you sign NDAs?", a: "Yes. We're happy to sign a non-disclosure agreement before you share any details about your project." },
  { q: "Can you work with our existing systems?", a: "Yes. Most of our projects integrate with existing ERPs, CRMs, payment gateways or databases. We review what you have before recommending changes." },
  { q: "Do you provide support after launch?", a: "Yes. We offer support and maintenance plans with agreed response times, security updates and a monthly allowance for improvements." },
  { q: "Which technologies do you use?", a: "We choose based on your needs. Common choices include React, Next.js, Node.js, Laravel, Python, Flutter, PostgreSQL and AWS. See our technologies page for more." },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero crumbs={[{ name: "FAQs", path: "/faqs" }]} title="Frequently asked questions" lede="Straight answers to what clients ask us most." />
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
