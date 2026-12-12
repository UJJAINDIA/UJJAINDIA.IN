import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";

export const metadata = pageMeta({ title: "Privacy policy", path: "/privacy-policy", description: "How UJJAINDIA Group collects, uses and protects personal information submitted through this website." });

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy policy", path: "/privacy-policy" }]} title="Privacy policy" lede="Last updated 12 December 2026." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container prose">
          <h2>Who we are</h2>
          <p>This website ({site.domain}) is operated by {site.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy explains what personal information we collect through the website and how we use it.</p>
          <h2>What we collect</h2>
          <p>When you submit the contact form we collect the details you provide: your name, business email, phone number, company name, the service you&apos;re interested in, your budget range and your project details. Our hosting provider may also record standard technical logs such as IP address and browser type for security.</p>
          <h2>How we use it</h2>
          <ul><li>To reply to your enquiry and discuss your project</li><li>To prepare proposals and estimates you ask for</li><li>To protect the website from abuse and spam</li></ul>
          <p>We do not sell your personal information or use it for unrelated marketing without your consent.</p>
          <h2>Sharing</h2>
          <p>We share information only with service providers that help us run the website and deliver email, under appropriate confidentiality terms, or where the law requires it.</p>
          <h2>Retention</h2>
          <p>We keep enquiry data for as long as needed to respond and maintain a business relationship, and then delete it or anonymise it.</p>
          <h2>Your rights</h2>
          <p>You can ask us to access, correct or delete the personal information we hold about you by contacting us{site.email ? <> at <a href={`mailto:${site.email}`}>{site.email}</a></> : " through the contact page"}.</p>
          <h2>Cookies</h2>
          <p>This website does not use advertising or tracking cookies. It stores a single session value in your browser to avoid repeating the intro animation.</p>
          <h2>Changes</h2>
          <p>We may update this policy. The date at the top shows when it last changed.</p>
        </div>
      </section>
    </>
  );
}
