import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";

const cols = [
  { title: "Company", links: [
    { label: "About us", href: "/about" }, { label: "Our team", href: "/team" }, { label: "Careers", href: "/careers" },
    { label: "Portfolio", href: "/portfolio" }, { label: "Contact", href: "/contact" } ] },
  { title: "Services", links: [
    { label: "Software development", href: "/services/custom-software-development" },
    { label: "Web development", href: "/services/website-development" },
    { label: "App development", href: "/services/mobile-app-development" },
    { label: "AI solutions", href: "/services/ai-machine-learning" },
    { label: "Cloud solutions", href: "/services/cloud-computing" },
    { label: "ERP & CRM", href: "/solutions" } ] },
  { title: "Resources", links: [
    { label: "Blog", href: "/insights" }, { label: "Case studies", href: "/portfolio" }, { label: "FAQs", href: "/faqs" },
    { label: "Privacy policy", href: "/privacy-policy" }, { label: "Terms & conditions", href: "/terms" } ] },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="site-footer__cta">
          <div>
            <p className="site-footer__kicker">Engineering Tomorrow. Building Digital Excellence.</p>
            <h2>Ready to build what&apos;s next?</h2>
          </div>
          <div className="btn-row">
            <Magnetic><Link href="/contact?intent=project#enquiry" className="btn btn--red btn--lg">Start a project</Link></Magnetic>
            <Link href="/contact?intent=quote#enquiry" className="btn btn--outline-white btn--lg">Get a quote</Link>
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="logo logo--light" aria-label="UJJAINDIA home">
              <LogoMark />
              <span className="logo__word">UJJAINDIA</span>
            </Link>
            <p>{site.description}</p>
            <ul className="site-footer__contact">
              <li><ArrowUpRight size={16} aria-hidden="true" /><a href={site.url}>{site.domain}</a></li>
              {site.email && <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><Phone size={16} aria-hidden="true" /><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>}
              {site.address && <li><MapPin size={16} aria-hidden="true" /><span>{site.address}</span></li>}
            </ul>
            {site.social.length > 0 && (
              <ul className="site-footer__social" aria-label="Social media">
                {site.social.map((s) => (
                  <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
                ))}
              </ul>
            )}
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="site-footer__title">{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="site-footer__mark" aria-hidden="true">
        <span className="site-footer__word">UJJAINDIA</span>
        <span className="site-footer__ring"><i /><i /><i /></span>
      </div>

      <div className="container site-footer__base">
        <p>© 2026 UJJAINDIA Group. All Rights Reserved.</p>
        <p>Made in India for clients worldwide</p>
      </div>
    </footer>
  );
}
