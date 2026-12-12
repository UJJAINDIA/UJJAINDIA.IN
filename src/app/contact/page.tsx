import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PageArt } from "@/components/PageArt";
import { ContactChannels, ContactMain, ContactFaq } from "@/components/ContactPage";

export const metadata = pageMeta({ title: "Contact us", path: "/contact", description: "Talk to UJJAINDIA about your software, app, AI, cloud or digital transformation project. Call, WhatsApp, email or send your brief. We reply within one business day." });

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} title="Let's talk about your project" lede="Whether you have a detailed brief or just an idea, we'll help you work out the next step." aside={<PageArt seed="contact" icon="headset" labels={["Call", "WhatsApp", "Email"]} variant="solution" />}>
        <ul className="chips contact-chips" style={{ marginTop: 28 }}>
          <li><a href="#enquiry">Reply within 1 business day</a></li>
          <li><a href="#enquiry">Senior engineers</a></li>
          <li><a href="#enquiry">Pune, India</a></li>
        </ul>
      </PageHero>
      <ContactChannels />
      <ContactMain />
      <ContactFaq />
    </>
  );
}
