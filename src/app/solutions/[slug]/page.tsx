import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { solutions, getSolution } from "@/data/solutions";
import { PageHero, SectionHead } from "@/components/PageHero";
import { Icon3D } from "@/components/Icon";
import { CheckList, CtaSection } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} (${s.short}) software`, path: `/solutions/${s.slug}`, description: `${s.summary} Built and tailored by UJJAINDIA for ${s.forWho.toLowerCase()}.` });
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const others = solutions.filter((x) => x.slug !== s.slug).slice(0, 6);
  return (
    <>
      <PageHero crumbs={[{ name: "Solutions", path: "/solutions" }, { name: s.short, path: `/solutions/${s.slug}` }]} title={s.title} lede={s.summary} aside={<Icon3D name={s.icon} size="lg" />} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container detail">
          <div>
            <h2>Core modules</h2>
            <CheckList items={s.modules} />
            <h2>Who it&apos;s for</h2>
            <p className="section-lede" style={{ marginTop: 0 }}>{s.forWho}.</p>
            <h2>How we tailor it</h2>
            <CheckList items={["Workshops to map your current process", "Configuration and custom modules where you need them", "Integration with your existing tools and data", "Training, go-live support and ongoing updates"]} />
          </div>
          <aside className="detail__aside glass">
            <h2>See it with your data</h2>
            <p>Book a walkthrough and we&apos;ll show how {s.short} would work for your team.</p>
            <Link href="/contact?intent=quote#enquiry" className="btn btn--red">Request a walkthrough</Link>
          </aside>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Other solutions" />
          <ul className="chips">{others.map((o) => <li key={o.slug}><Link href={`/solutions/${o.slug}`}>{o.title}</Link></li>)}</ul>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
