import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { posts, getPost, sortedPosts } from "@/data/posts";
import { PageHero, SectionHead } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/sections";
import { publishedPost, mediaUrl } from "@/lib/content";
import { readingMinutes } from "@/lib/markdown";
import { livePosts } from "@/lib/live";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const p = getPost(slug);
  if (!p) {
    const d = await publishedPost(slug);
    if (!d) return {};
    const m = pageMeta({ title: d.seo_title || d.title, path: `/insights/${d.slug}`, description: d.seo_description || d.excerpt });
    return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: d.published_at?.toISOString(), ...(d.cover_image_id ? { images: [mediaUrl(d.cover_image_id)!] } : {}) } };
  }
  const m = pageMeta({ title: p.title, path: `/insights/${p.slug}`, description: p.excerpt });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date } };
}

export default async function PostPage({ params }: Props) {
  const slug = (await params).slug;
  const p = getPost(slug);
  if (!p) {
    const d = await publishedPost(slug);
    if (!d) notFound();
    const iso = (d.published_at ?? d.updated_at).toISOString();
    const cover = mediaUrl(d.cover_image_id);
    const more = [...(await livePosts()).filter((x) => x.slug !== d.slug), ...sortedPosts].slice(0, 3);
    return (
      <>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: d.title, description: d.seo_description || d.excerpt, datePublished: iso, dateModified: d.updated_at.toISOString(), ...(cover ? { image: `${site.url}${cover}` } : {}), articleSection: d.category ?? undefined, author: { "@type": "Organization", name: site.legalName }, publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/brand/mark-512.png` } }, mainEntityOfPage: `${site.url}/insights/${d.slug}` }} />
        <PageHero crumbs={[{ name: "Insights", path: "/insights" }, { name: d.title, path: `/insights/${d.slug}` }]} title={d.title} lede={d.excerpt}>
          <p className="post-meta">{d.category && <span>{d.category}</span>}<time dateTime={iso}>{new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time><span>{readingMinutes(d.body)} min read</span></p>
        </PageHero>
        {cover && <div className="container"><img className="cover-photo" src={cover} alt="" /></div>}
        <article className="section" style={{ paddingTop: 16 }}>
          <div className="container prose prose--db" dangerouslySetInnerHTML={{ __html: d.html }} />
        </article>
        <section className="section section--mist">
          <div className="container">
            <SectionHead title="Keep reading" />
            <div className="grid grid--posts">{more.map((m) => <PostCard key={m.slug} p={m} />)}</div>
          </div>
        </section>
      </>
    );
  }
  const more = sortedPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const date = new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, articleSection: p.category, author: { "@type": "Organization", name: site.legalName }, publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/brand/mark-512.png` } }, mainEntityOfPage: `${site.url}/insights/${p.slug}` }} />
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
    </>
  );
}
