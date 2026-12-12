import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Contact us", path: "/contact", description: "Talk to UJJAINDIA about your software, app, AI, cloud or digital transformation project. We reply within one business day." });

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} title="Let's talk about your project" lede="Whether you have a detailed brief or just an idea, we'll help you work out the next step."  aside={<PageArt seed="contact" icon="headset" labels={["Call", "WhatsApp", "Email"]} variant="solution" />} />
      <ContactSection asPage />
    </>
  );
}
