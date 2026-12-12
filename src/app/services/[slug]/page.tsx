import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { postsForService } from "@/data/posts";
import { PostCard } from "@/components/blog/PostCard";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { services, getService } from "@/data/services";
import { industries } from "@/data/industries";
import { PageHero, SectionHead } from "@/components/PageHero";
import { PageArt } from "@/components/PageArt";
import { FaqList } from "@/components/FaqList";
import { FeatureGrid, DeliverySteps, DetailBanner } from "@/components/DetailBlocks";
import { serviceDetails } from "@/data/details/services";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, ServiceCard } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} Company in Pune, India`, path: `/services/${s.slug}`, description: `${s.summary} ${s.intro}`.slice(0, 158) });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = services.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 3);
  const guides = postsForService(s.slug).slice(0, 3);
  const det = serviceDetails[s.slug];
  const inds = industries.filter((x) => x.services.includes(s.slug)).slice(0, 8);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, provider: { "@type": "Organization", name: site.legalName, url: site.url }, areaServed: "Worldwide", url: `${site.url}/services/${s.slug}` }} />
      <PageHero crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} title={s.title} lede={s.intro} aside={<PageArt seed={s.slug} icon={s.icon} labels={s.stack} />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container detail">
          <div>
            {det && (
              <div className="overview">
                <h2>Overview</h2>
                {det.overview.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
              </div>
            )}
            {det && (
              <>
                <h2>Key capabilities</h2>
                <FeatureGrid items={det.features} />
              </>
            )}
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
            <h2>Discuss your project</h2>
            <p>Tell us what you need. We&apos;ll reply within one business day with next steps and a rough estimate.</p>
            <Link href="/contact?intent=quote#enquiry" className="btn btn--red">Get a quote</Link>
            <Link href="/portfolio" className="btn btn--ghost" style={{ marginTop: 10 }}>See our work</Link>
          </aside>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead title={`How we deliver ${s.title}`} lede="A clear, staged process with working software to review every two weeks." />
          <DeliverySteps />
        </div>
      </section>
      {det && (
        <section className="section">
          <div className="container hfaq">
            <div><SectionHead title={`${s.title}: common questions`} /></div>
            <FaqList items={det.faqs} />
          </div>
        </section>
      )}
      <DetailBanner title={`Planning ${s.title}?`} text={`Talk to our Pune team about scope, timeline and budget. You'll get practical advice, not a sales pitch.`} chips={s.outcomes} />
      {related.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <SectionHead title="Related services" />
            <div className="related">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
          </div>
        </section>
      )}
      {guides.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title={`Guides on ${s.title.toLowerCase()}`} action={<Link href="/insights" className="text-link" style={{ marginTop: 0 }}>All articles</Link>} />
            <div className="grid grid--posts">{guides.map((g) => <PostCard key={g.slug} p={g} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
