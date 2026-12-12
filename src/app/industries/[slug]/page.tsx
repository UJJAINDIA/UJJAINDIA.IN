import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { industries, getIndustry } from "@/data/industries";
import { getService } from "@/data/services";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Icon3D } from "@/components/Icon";
import { CheckList, ServiceCard, CtaSection } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = getIndustry((await params).slug);
  if (!x) return {};
  return pageMeta({ title: `${x.title} software development`, path: `/industries/${x.slug}`, description: x.summary });
}

export default async function IndustryPage({ params }: Props) {
  const x = getIndustry((await params).slug);
  if (!x) notFound();
  const svcs = x.services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return (
    <>
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }, { name: x.title, path: `/industries/${x.slug}` }]} title={`Software for ${x.title.toLowerCase()}`} lede={x.summary} aside={<Icon3D name={x.icon} size="lg" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container detail">
          <div>
            <h2>Challenges we hear most</h2>
            <ul className="split-list">{x.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
            <h2>What we build</h2>
            <CheckList items={x.solutions} />
          </div>
          <aside className="detail__aside glass">
            <h2>Working in {x.title.toLowerCase()}?</h2>
            <p>Tell us about your operations and we&apos;ll suggest where software can help first.</p>
            <Link href="/contact?intent=project#enquiry" className="btn btn--red">Start a conversation</Link>
          </aside>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Relevant services" />
          <div className="related">{svcs.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
