import Link from "@/components/AppLink";
import { PostCard } from "./blog/PostCard";
export { PostCard };
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { stats, statsAreVerified, site, tel } from "@/data/site";
import { faqs } from "@/data/faqs";
import { FaqList } from "./FaqList";
import { Mail, Phone } from "lucide-react";
import { about, process, reasons } from "@/data/company";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";
import { techGroups } from "@/data/technologies";
import { sortedPosts } from "@/data/posts";
import { Icon, Icon3D, type IconName } from "./Icon";
import { TechLogo } from "./TechLogo";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { SectionHead } from "./PageHero";
import { Magnetic } from "./Magnetic";
import { Split } from "./Split";
import { engagement } from "@/data/company";
import { Code, Cloud, Brain, Shield, Smartphone, Database } from "lucide-react";

export function Stats() {
  return (
    <section className="stats" aria-label="Company at a glance">
      <div className="container">
        <dl className="stats__row">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
        {!statsAreVerified && <p className="note">Figures are provisional and will be updated with verified numbers.</p>}
      </div>
    </section>
  );
}

export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__art" aria-hidden="true">
          <div className="stack3d">
            <span className="stack3d__layer stack3d__layer--1" />
            <span className="stack3d__layer stack3d__layer--2" />
            <span className="stack3d__layer stack3d__layer--3" />
            <span className="stack3d__layer stack3d__layer--4" />
          </div>
        </div>
        <div>
          <Split as="h2" id="about-title" className="section-title" text={about.heading} />
          <p className="section-lede">{about.intro}</p>
          <div className="about__blocks">
            {about.blocks.map((b) => (
              <Reveal key={b.title} className="about__block">
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </Reveal>
            ))}
          </div>
          {!full && <Link href="/about" className="text-link">More about UJJAINDIA <ArrowRight size={16} aria-hidden="true" /></Link>}
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ s }: { s: (typeof services)[number] }) {
  return (
    <article className="card card--service">
      <Icon3D name={s.icon} />
      <h3><Link href={`/services/${s.slug}`} className="stretched">{s.title}</Link></h3>
      <p>{s.summary}</p>
      <span className="card__more" aria-hidden="true">Learn more <ArrowRight size={15} /></span>
    </article>
  );
}

export function ServicesSection({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" title="What we build" lede="Eighteen services, one team. Pick a starting point or tell us the problem and we'll recommend the right mix."
          action={limit ? <Link href="/services" className="btn btn--ghost">All services</Link> : undefined} />
        <div className="grid grid--services">
          {list.map((s) => <ServiceCard key={s.slug} s={s} />)}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="section section--mist" aria-labelledby="industries-title">
      <div className="container">
        <SectionHead id="industries-title" title="Industries we serve" lede="Software shaped by how each sector really operates." action={<Link href="/industries" className="btn btn--ghost">Explore industries</Link>} />
        <ul className="industry-grid">
          {industries.map((x) => (
            <li key={x.slug}>
              <Link href={`/industries/${x.slug}`} className="industry-tile">
                <Icon name={x.icon} size={22} />
                <span>{x.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TechSection() {
  return (
    <section className="section" aria-labelledby="tech-title">
      <div className="container">
        <SectionHead id="tech-title" title="Our technology ecosystem" lede="Proven tools, chosen for each project's needs rather than habit." action={<Link href="/technologies" className="btn btn--ghost">How we choose</Link>} />
        <div className="eco">
          {techGroups.map((g) => (
            <div key={g.name} className="eco__group">
              <h3>{g.name}</h3>
              <ul>
                {g.items.map((t) => (
                  <li key={t.name} className="eco__chip" tabIndex={0}>
                    <TechLogo tech={t} size={22} />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionsSection({ variant = "cards" }: { variant?: "cards" | "list" }) {
  if (variant === "list") {
    return (
      <section className="section section--mist" aria-labelledby="solutions-title">
        <div className="container">
          <SectionHead id="solutions-title" title="Ready-to-tailor solutions" lede="Proven platforms we adapt to your business, so you launch in weeks instead of months." action={<Link href="/solutions" className="btn btn--ghost">All solutions</Link>} />
          <ul className="sollist">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="sollist__a">
                  <span className="sollist__ic"><Icon name={s.icon} size={20} /></span>
                  <span className="sollist__t"><strong>{s.title}</strong><small>{s.summary}</small></span>
                  <ArrowUpRight size={18} className="sollist__go" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section className="section section--mist" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHead id="solutions-title" title="Ready-to-tailor solutions" lede="Proven platforms we adapt to your business, so you launch in weeks instead of months." action={<Link href="/solutions" className="btn btn--ghost">All solutions</Link>} />
        <div className="grid grid--solutions">
          {solutions.map((s) => (
            <article key={s.slug} className="card card--solution">
              <div className="card--solution__top">
                <Icon3D name={s.icon} size="sm" />
                <span className="pill">{s.short}</span>
              </div>
              <h3><Link href={`/solutions/${s.slug}`} className="stretched">{s.title}</Link></h3>
              <p>{s.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead id="process-title" title="How a project runs" lede="Seven stages, with working software to review every two weeks." />
      </div>
      <div className="process__track" tabIndex={0} aria-label="Development process, scrollable">
        <ol className="process__list container">
          {process.map((p, i) => (
            <Reveal as="li" key={p.title} className="process__step" delay={i * 90}>
              <span className="process__dot" aria-hidden="true"><b>{i + 1}</b></span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container why">
        <div className="why__intro">
          <Split as="h2" id="why-title" className="section-title" text="Why choose UJJAINDIA" />
          <p className="section-lede">What you can expect from us on every engagement, in writing.</p>
          <TechCube />
        </div>
        <ul className="why__list">
          {reasons.map((r) => (
            <li key={r.title}>
              <Icon name={r.icon} size={22} />
              <div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function InsightsSection() {
  const list = sortedPosts.slice(0, 3);
  return (
    <section className="section section--mist" aria-labelledby="insights-title">
      <div className="container">
        <SectionHead id="insights-title" title="Insights" lede="Practical writing on software, AI and running a digital business." action={<Link href="/insights" className="btn btn--ghost">All articles</Link>} />
        <div className="grid grid--posts">
          {list.map((p) => <PostCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <div className="cta__copy">
          <Split as="h2" id="cta-title" text="Have an Idea? Let's Build Something Extraordinary." />
          <p>Partner with UJJAINDIA to turn your business vision into powerful digital solutions.</p>
          <div className="btn-row">
            <Magnetic><Link href="/contact?intent=project#enquiry" className="btn btn--white">Start a project</Link></Magnetic>
            <Link href="/contact#enquiry" className="btn btn--outline-white">Contact our team</Link>
          </div>
        </div>
        <div className="cta__art" aria-hidden="true">
          <div className="knot">
            {Array.from({ length: 12 }, (_, i) => <span key={i} style={{ transform: `rotateY(${i * 15}deg) rotateX(${i * 7}deg)` }} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((t) => <li key={t}><Check size={18} aria-hidden="true" /><span>{t}</span></li>)}
    </ul>
  );
}

export function TechMarquee() {
  const items = techGroups.flatMap((g) => g.items).filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t.name}><TechLogo tech={t} size={26} /><span>{t.name}</span></li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label="Technologies we work with">
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </section>
  );
}

const cubeFaces = [
  { k: "f", Icon: Code, label: "Code" },
  { k: "b", Icon: Cloud, label: "Cloud" },
  { k: "l", Icon: Brain, label: "AI" },
  { k: "r", Icon: Shield, label: "Security" },
  { k: "t", Icon: Smartphone, label: "Mobile" },
  { k: "d", Icon: Database, label: "Data" },
];

export function TechCube() {
  return (
    <div className="tcube" aria-hidden="true">
      <div className="tcube__spin">
        {cubeFaces.map(({ k, Icon, label }) => (
          <span key={k} className={`tcube__f tcube__f--${k}`}><Icon size={34} strokeWidth={1.5} /><b>{label}</b></span>
        ))}
      </div>
      <span className="tcube__shadow" />
    </div>
  );
}

export function EngagementSection() {
  return (
    <section className="section section--mist" aria-labelledby="engage-title">
      <div className="container">
        <SectionHead id="engage-title" title="Ways to work with us" lede="Pick the model that fits your budget and how much you want to be involved, then see what each one includes." />
        <div className="grid grid--engage">
          {engagement.map((m) => (
            <div key={m.title} className="flip" tabIndex={0}>
              <div className="flip__inner">
                <div className="flip__face flip__front">
                  <Icon3D name={m.icon} size="lg" />
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <span className="flip__hint">See what&apos;s included</span>
                </div>
                <div className="flip__face flip__back">
                  <h3>{m.title}</h3>
                  <p className="flip__best">Best for: {m.bestFor}</p>
                  <ul>{m.points.map((pt) => <li key={pt}><Check size={16} aria-hidden="true" />{pt}</li>)}</ul>
                  <Link href="/contact?intent=quote#enquiry" className="btn btn--white btn--sm">Discuss this model</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PromoBanner() {
  const items: { icon: IconName; title: string; text: string }[] = [
    { icon: "headset", title: "Free first consultation", text: "A 30-minute call with a senior engineer to talk through your idea or problem." },
    { icon: "receipt", title: "Written estimate", text: "After discovery you get scope, timeline and cost in writing, with assumptions spelled out." },
    { icon: "shield", title: "NDA on request", text: "We sign a non-disclosure agreement before you share anything sensitive." },
  ];
  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="container promo__inner">
        <div className="promo__head">
          <Split as="h2" id="promo-title" text="Starting a project with us is simple." />
          <Link href="/contact?intent=consultation#enquiry" className="btn btn--white">Book a free consultation</Link>
        </div>
        <ul className="promo__list">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 80} className="promo__item">
              <Icon3D name={it.icon} size="sm" />
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeFaqSection() {
  return (
    <section className="section" aria-labelledby="hfaq-title">
      <div className="container hfaq">
        <div>
          <SectionHead id="hfaq-title" title="Questions clients ask before they start" lede="Costs, timelines, code ownership and support, answered plainly." />
          <Link href="/faqs" className="btn btn--ghost">All questions</Link>
        </div>
        <FaqList items={faqs.slice(0, 5)} />
      </div>
    </section>
  );
}

export function OfficeBand() {
  return (
    <section className="office" aria-labelledby="office-title">
      <div className="container office__inner">
        <div className="office__copy">
          <p className="office__eyebrow">Our office</p>
          <h2 id="office-title">Visit us in Pune</h2>
          <address>{site.address}</address>
        </div>
        <div className="office__contact">
          <ul className="office__lines">
            {site.phones.map((p) => <li key={p}><Phone size={16} aria-hidden="true" /><a href={tel(p)}>{p}</a></li>)}
            {site.emails.map((e) => <li key={e}><Mail size={16} aria-hidden="true" /><a href={`mailto:${e}`}>{e}</a></li>)}
          </ul>
          <div className="btn-row">
            <a href={site.mapLink} className="btn btn--red" target="_blank" rel="noopener noreferrer">Get directions</a>
            <Link href="/contact#enquiry" className="btn btn--ghost">Send an enquiry</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
