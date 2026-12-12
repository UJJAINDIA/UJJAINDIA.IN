import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { projects, getProject } from "@/data/portfolio";
import { PageHero } from "@/components/PageHero";
import { ProjectCover } from "@/components/ProjectCover";
import { CheckList } from "@/components/sections";
import { publishedProject, mediaUrl } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const p = getProject(slug);
  if (!p) {
    const d = await publishedProject(slug);
    return d ? pageMeta({ title: d.title, path: `/portfolio/${d.slug}`, description: d.summary }) : {};
  }
  return pageMeta({ title: `${p.title} (demo case study)`, path: `/portfolio/${p.slug}`, description: p.summary });
}

export default async function ProjectPage({ params }: Props) {
  const slug = (await params).slug;
  const p = getProject(slug);
  if (!p) {
    const d = await publishedProject(slug);
    if (!d) notFound();
    const cover = mediaUrl(d.cover_image_id);
    return (
      <>
        <PageHero crumbs={[{ name: "Portfolio", path: "/portfolio" }, { name: d.title, path: `/portfolio/${d.slug}` }]} title={d.title} lede={d.summary} />
        {cover && (
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="container"><img className="cover-photo" src={cover} alt={d.title} /></div>
          </section>
        )}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container detail">
            <div className="prose prose--db" dangerouslySetInnerHTML={{ __html: d.html }} />
            <aside className="detail__aside glass">
              <h2>Project details</h2>
              <dl className="facts">
                {d.client && <div><dt>Client</dt><dd>{d.client}</dd></div>}
                {d.category && <div><dt>Category</dt><dd>{d.category}</dd></div>}
                {d.tech.length > 0 && <div><dt>Technology</dt><dd>{d.tech.join(", ")}</dd></div>}
              </dl>
              <Link href="/contact?intent=project#enquiry" className="btn btn--red">Build something similar</Link>
            </aside>
          </div>
        </section>
      </>
    );
  }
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
    </>
  );
}
