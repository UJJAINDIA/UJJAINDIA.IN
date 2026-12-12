import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { projects, getProject } from "@/data/portfolio";
import { PageHero } from "@/components/PageHero";
import { ProjectCover } from "@/components/ProjectCover";
import { CheckList, CtaSection } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title} (demo case study)`, path: `/portfolio/${p.slug}`, description: p.summary });
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: "Portfolio", path: "/portfolio" }, { name: p.title, path: `/portfolio/${p.slug}` }]} title={p.title} lede={p.summary}>
        <p className="note" style={{ marginTop: 18 }}>Demo case study. It illustrates our approach and will be replaced by a real client project.</p>
      </PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card" style={{ padding: 0, overflow: "hidden" }}><ProjectCover project={p} /></div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container detail">
          <div>
            <h2>The challenge</h2>
            <p className="section-lede" style={{ marginTop: 0 }}>{p.challenge}</p>
            <h2>Our approach</h2>
            <CheckList items={p.approach} />
            <h2>The result</h2>
            <p className="section-lede" style={{ marginTop: 0 }}>{p.result}</p>
          </div>
          <aside className="detail__aside glass">
            <h2>Project details</h2>
            <dl className="facts">
              <div><dt>Industry</dt><dd>{p.industry}</dd></div>
              <div><dt>Category</dt><dd>{p.category}</dd></div>
              <div><dt>Technology</dt><dd>{p.stack.join(", ")}</dd></div>
            </dl>
            <Link href="/contact?intent=project#enquiry" className="btn btn--red">Build something similar</Link>
          </aside>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
