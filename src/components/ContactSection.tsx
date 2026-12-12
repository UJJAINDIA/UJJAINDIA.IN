import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { site, whatsappLink, tel } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { WhatsAppGlyph } from "./Floating";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const wa = whatsappLink();
  const Heading = asPage ? "h2" : "h2";
  return (
    <section className="section contact" id="enquiry" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__info">
          <Heading id="contact-title" className="section-title">Tell us what you&apos;re building</Heading>
          <p className="section-lede">Share a few details and a senior engineer will reply within one business day.</p>
          <ul className="contact__list">
            <li><Globe size={20} aria-hidden="true" /><span><small>Website</small><a href={site.url}>{site.domain}</a></span></li>
            <li><Phone size={20} aria-hidden="true" /><span><small>Phone</small>{site.phones.map((p, i) => <span key={p}>{i > 0 && <br />}<a href={tel(p)}>{p}</a></span>)}</span></li>
            <li><Mail size={20} aria-hidden="true" /><span><small>Email</small>{site.emails.map((e, i) => <span key={e}>{i > 0 && <br />}<a href={`mailto:${e}`}>{e}</a></span>)}</span></li>
            <li><MapPin size={20} aria-hidden="true" /><span><small>Office</small><a href={site.mapLink} target="_blank" rel="noopener noreferrer">{site.address}</a></span></li>
            <li><span className="contact__co" aria-hidden="true">UJ</span><span><small>Company</small>{site.legalName}</span></li>
          </ul>
          <div className="btn-row" style={{ marginTop: 24 }}>
            {wa && <a href={wa} className="btn btn--wa" target="_blank" rel="noopener noreferrer"><WhatsAppGlyph /> Chat on WhatsApp</a>}
            <a href={tel(site.phones[0])} className="btn btn--ghost"><Phone size={18} aria-hidden="true" /> Call {site.phones[0]}</a>
          </div>
          <div className="map">
            {site.mapEmbedUrl ? (
              <iframe src={site.mapEmbedUrl} title={`${site.legalName} location on Google Maps`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            ) : (
              <div className="map__placeholder" role="img" aria-label="Map unavailable">
                <MapPin size={28} aria-hidden="true" />
                <p>Office map will appear here once the address is published.</p>
              </div>
            )}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
