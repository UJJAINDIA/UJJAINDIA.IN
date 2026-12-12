import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { services, getService } from "@/data/services";
import { industries } from "@/data/industries";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Icon3D } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, ServiceCard, CtaSection } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.title, path: `/services/${s.slug}`, description: `${s.summary} ${s.intro}`.slice(0, 158) });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = services.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 3);
  const inds = industries.filter((x) => x.services.includes(s.slug)).slice(0, 8);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, provider: { "@type": "Organization", name: site.legalName, url: site.url }, areaServed: "Worldwide", url: `${site.url}/services/${s.slug}` }} />
      <PageHero crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} title={s.title} lede={s.intro} aside={<Icon3D name={s.icon} size="lg" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container detail">
          <div>
            <h2>What we deliver</h2>
            <CheckList items={s.deliverables} />
            <h2>What changes for you</h2>
            <ul className="split-list">{s.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            <h2>Typical technology</h2>
            <ul className="chips">{s.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            {inds.length > 0 && (
              <>
                <h2>Industries that use this</h2>
                <ul className="chips">{inds.map((x) => <li key={x.slug}><Link href={`/industries/${x.slug}`}>{x.title}</Link></li>)}</ul>
              </>
            )}
          </div>
          <aside className="detail__aside glass">
            <h2>Discuss {s.title.toLowerCase()}</h2>
            <p>Tell us what you need. We&apos;ll reply within one business day with next steps and a rough estimate.</p>
            <Link href="/contact?intent=quote#enquiry" className="btn btn--red">Get a quote</Link>
            <Link href="/portfolio" className="btn btn--ghost" style={{ marginTop: 10 }}>See our work</Link>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <SectionHead title="Related services" />
            <div className="related">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
          </div>
        </section>
      )}
      <CtaSection />
    </>
  );
}
