import { Mail, MapPin, Phone, MessageSquareText, CalendarCheck, FileSignature, Rocket } from "lucide-react";
import { site, tel, whatsappLink } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { WhatsAppGlyph } from "./Floating";
import { SectionHead } from "./PageHero";
import { FaqList } from "./FaqList";
import type { Faq } from "@/data/faqs";

const steps = [
  { icon: MessageSquareText, title: "We reply", text: "A senior engineer reads your message and replies within one business day." },
  { icon: CalendarCheck, title: "Discovery call", text: "A short call to understand your goals, users, timeline and budget." },
  { icon: FileSignature, title: "Proposal", text: "A clear written scope with milestones, a timeline and a cost estimate." },
  { icon: Rocket, title: "Kick-off", text: "We agree the plan, set up the team and start building in short sprints." },
];

const contactFaqs: Faq[] = [
  { q: "How soon will you reply?", a: "Within one business day. If your enquiry is urgent, call or message us on WhatsApp and mention it." },
  { q: "What should I include in my message?", a: "What you want to build, who will use it, any deadline and a rough budget if you have one. A short paragraph is enough to start." },
  { q: "Can we start with a small pilot?", a: "Yes. Many projects begin with a short discovery or pilot phase so you can see working software before committing to a larger build." },
  { q: "I only have an idea. Is that enough?", a: "Yes. We help you shape the idea into a scope, pick the right technology and plan the first version." },
];

export function ContactChannels() {
  const wa = whatsappLink();
  const cards = [
    { k: "call", icon: <Phone size={22} aria-hidden="true" />, title: "Call us", text: "Speak to our team directly.", lines: site.phones.map((p) => ({ label: p, href: tel(p) })), cta: { label: "Call now", href: tel(site.phones[0]) } },
    ...(wa ? [{ k: "wa", icon: <WhatsAppGlyph />, title: "WhatsApp", text: "Quick questions, files and voice notes.", lines: [{ label: site.phones[0], href: wa }], cta: { label: "Start a chat", href: wa, ext: true } }] : []),
    { k: "mail", icon: <Mail size={22} aria-hidden="true" />, title: "Email", text: "Send a brief, documents or an RFP.", lines: site.emails.map((e) => ({ label: e, href: `mailto:${e}` })), cta: { label: "Write to us", href: `mailto:${site.email}` } },
    { k: "visit", icon: <MapPin size={22} aria-hidden="true" />, title: "Visit", text: site.address, lines: [], cta: { label: "Get directions", href: site.mapLink, ext: true } },
  ];
  return (
    <section className="section channels" aria-label="Ways to reach us">
      <div className="container channels__grid">
        {cards.map((c) => (
          <article key={c.k} className={`channel channel--${c.k}`}>
            <span className="channel__ic">{c.icon}</span>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            {c.lines.length > 0 && <ul>{c.lines.map((l) => <li key={l.label}><a href={l.href} {...("ext" in c.cta && c.cta.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a></li>)}</ul>}
            <a className="channel__cta" href={c.cta.href} {...("ext" in c.cta && c.cta.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.cta.label}<span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactMain() {
  return (
    <section className="section cmain" id="enquiry" aria-labelledby="cmain-title">
      <div className="container cmain__grid">
        <div className="cmain__info">
          <h2 id="cmain-title" className="section-title">Send us your brief</h2>
          <p className="section-lede">Choose what you need, add a few details and we&apos;ll take it from there.</p>
          <ol className="cmain__steps">
            {steps.map((s, i) => (
              <li key={s.title} style={{ ["--i" as string]: i }}>
                <span className="cmain__ic"><s.icon size={20} aria-hidden="true" /></span>
                <div><b>{s.title}</b><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="cmain__promise">
            <p><b>1 day</b><span>reply time</span></p>
            <p><b>Senior</b><span>engineers on every call</span></p>
            <p><b>Private</b><span>your details stay with us</span></p>
          </div>
        </div>
        <ContactForm idPrefix="f" />
      </div>
    </section>
  );
}

export function ContactFaq() {
  return (
    <section className="section section--mist" aria-labelledby="cfaq-title">
      <div className="container cfaq">
        <SectionHead id="cfaq-title" title="Before you get in touch" lede="Quick answers to what people usually ask first." />
        <FaqList items={contactFaqs} />
      </div>
    </section>
  );
}
