import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { posts, getPost, sortedPosts } from "@/data/posts";
import { PageHero, SectionHead } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { PostCard, CtaSection } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const m = pageMeta({ title: p.title, path: `/insights/${p.slug}`, description: p.excerpt });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date } };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const more = sortedPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const date = new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, articleSection: p.category, author: { "@type": "Organization", name: site.legalName }, publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } }, mainEntityOfPage: `${site.url}/insights/${p.slug}` }} />
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }, { name: p.title, path: `/insights/${p.slug}` }]} title={p.title} lede={p.excerpt}>
        <p className="post-meta"><span>{p.category}</span><time dateTime={p.date}>{date}</time><span>{p.readMinutes} min read</span></p>
      </PageHero>
      <article className="section" style={{ paddingTop: 16 }}>
        <div className="container prose">
          {p.body.map((b, i) => (
            <div key={i}>
              {b.heading && <h2>{b.heading}</h2>}
              {b.paragraphs.map((t) => <p key={t}>{t}</p>)}
              {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
        </div>
      </article>
      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Keep reading" />
          <div className="grid grid--posts">{more.map((m) => <PostCard key={m.slug} p={m} />)}</div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
