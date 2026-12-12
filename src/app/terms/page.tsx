import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";

export const metadata = pageMeta({ title: "Terms and conditions", path: "/terms", description: "Terms that govern use of the UJJAINDIA Group website." });

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Terms and conditions", path: "/terms" }]} title="Terms and conditions" lede="Last updated 12 December 2026." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container prose">
          <h2>Using this website</h2>
          <p>By using {site.domain} you agree to these terms. If you don&apos;t agree, please don&apos;t use the website.</p>
          <h2>Information on the site</h2>
          <p>Content is provided for general information about {site.legalName} and its services. It is not professional advice and may change without notice. Demo projects and sample testimonials are clearly labelled as such.</p>
          <h2>Intellectual property</h2>
          <p>The text, design, graphics and code of this website belong to {site.legalName} unless stated otherwise. Third-party names and logos belong to their respective owners and are shown only to indicate technologies we work with.</p>
          <h2>Project engagements</h2>
          <p>Any software development work is governed by a separate written agreement. Nothing on this website forms a binding offer.</p>
          <h2>Limitation of liability</h2>
          <p>To the extent permitted by law, we are not liable for any loss arising from use of this website or reliance on its content.</p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India.</p>
        </div>
      </section>
    </>
  );
}
