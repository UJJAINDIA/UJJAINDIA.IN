import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";
import { posts, getPost, sortedPosts } from "@/data/posts";
import { PageHero, SectionHead } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { PostCard, ServiceCard } from "@/components/sections";
import Link from "@/components/AppLink";
import { BlogCover } from "@/components/blog/BlogCover";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { getService } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { breadcrumbLd } from "@/lib/seo";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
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
  const t = p.title.length > 60 ? p.title.split(":")[0] : p.title;
  const m = pageMeta({ title: t, path: `/insights/${p.slug}`, description: p.excerpt });
  return { ...m, keywords: [p.keyword, ...(p.tags ?? [])].filter((x): x is string => Boolean(x)), openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, section: p.category, tags: p.tags } };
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
  const sameCat = sortedPosts.filter((x) => x.slug !== p.slug && x.category === p.category);
  const more = [...sameCat, ...sortedPosts.filter((x) => x.slug !== p.slug && x.category !== p.category)].slice(0, 3);
  const idx = sortedPosts.findIndex((x) => x.slug === p.slug);
  const prev = sortedPosts[idx + 1];
  const next = sortedPosts[idx - 1];
  const date = new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const toc = p.body.filter((b) => b.heading).map((b) => ({ id: slugify(b.heading!), text: b.heading! }));
  if (p.faqs?.length) toc.push({ id: "faqs", text: "Frequently asked questions" });
  const svcs = (p.services ?? []).map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const ind = p.industry ? getIndustry(p.industry) : undefined;
  const url = `${site.url}/insights/${p.slug}`;
  const words = p.body.reduce((n, b) => n + b.paragraphs.join(" ").split(/\s+/).length + (b.list?.join(" ").split(/\s+/).length ?? 0), 0);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.date, articleSection: p.category, keywords: [p.keyword, ...(p.tags ?? [])].filter(Boolean).join(", "), wordCount: words, inLanguage: "en-IN", author: { "@type": "Organization", name: `${site.name} editorial team`, url: site.url }, publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/brand/mark-512.png` } }, mainEntityOfPage: url, image: `${site.url}/opengraph-image` }} />
      <section className="bpost-hero">
        <div className="container bpost-hero__grid">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/insights">Insights</Link></li>
                <li><span aria-current="page">{p.category}</span></li>
              </ol>
            </nav>
            <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: p.title, path: `/insights/${p.slug}` }])} />
            <p className="bpost-hero__cat">{p.category}</p>
            <h1 className="bpost-hero__title">{p.title}</h1>
            <p className="bpost-hero__lede">{p.excerpt}</p>
            <div className="bpost-hero__by">
              <span className="bpost-hero__avatar" aria-hidden="true">U</span>
              <div><strong>{site.name} editorial team</strong><p className="bmeta"><time dateTime={p.date}>{date}</time><span>{p.readMinutes} min read</span></p></div>
            </div>
          </div>
          <BlogCover slug={p.slug} category={p.category} industry={p.industry} label={p.keyword} size="hero" />
        </div>
      </section>

      <div className="container bpost">
        <article className="bpost__main prose">
          {p.takeaways?.length ? (
            <div className="takeaways">
              <h2>Key takeaways</h2>
              <ul>{p.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ) : null}
          {p.body.map((b, i) => (
            <div key={i}>
              {b.heading && <h2 id={slugify(b.heading)}>{b.heading}</h2>}
              {b.paragraphs.map((t) => <p key={t}>{t}</p>)}
              {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              {i === Math.floor(p.body.length / 2) && (
                <aside className="bpost__inline-cta">
                  <p><strong>Planning a project like this?</strong> Tell us what you need and get a free, no-obligation estimate.</p>
                  <Link href="/contact?intent=quote#enquiry" className="btn btn--red btn--sm" data-enquiry="quote">Get a free estimate</Link>
                </aside>
              )}
            </div>
          ))}
          {p.faqs?.length ? (
            <section className="bpost__faqs" aria-labelledby="faqs">
              <h2 id="faqs">Frequently asked questions</h2>
              <FaqList items={p.faqs} />
            </section>
          ) : null}
          {(p.tags?.length || p.keyword) && (
            <ul className="btags" aria-label="Topics">{[p.keyword, ...(p.tags ?? [])].filter(Boolean).map((t) => <li key={t}>{t}</li>)}</ul>
          )}
          <nav className="bpager" aria-label="More articles">
            {prev ? <Link href={`/insights/${prev.slug}`} className="bpager__a"><small>Previous</small><span>{prev.title}</span></Link> : <span />}
            {next ? <Link href={`/insights/${next.slug}`} className="bpager__a bpager__a--next"><small>Next</small><span>{next.title}</span></Link> : <span />}
          </nav>
        </article>

        <aside className="bpost__side">
          {toc.length > 1 && (
            <nav className="btoc" aria-label="On this page">
              <p className="btoc__title">On this page</p>
              <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
            </nav>
          )}
          <div className="bside-cta">
            <p className="bside-cta__t">Talk to an engineer</p>
            <p>Get practical advice on your website, app or software project. Free first call.</p>
            <Link href="/contact?intent=consultation#enquiry" className="btn btn--white btn--sm" data-enquiry="consultation">Book a free call</Link>
          </div>
          <div className="bshare">
            <p className="btoc__title">Share</p>
            <div>
              <a href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(p.title)}`} target="_blank" rel="noopener noreferrer">X</a>
            </div>
          </div>
        </aside>
      </div>

      {(svcs.length > 0 || ind) && (
        <section className="section section--mist">
          <div className="container">
            <SectionHead title="How we can help" lede="Services related to this article." />
            <div className="related">
              {ind && (
                <Link href={`/industries/${ind.slug}`} className="card blink">
                  <span className="blink__ic"><Icon name={ind.icon} size={22} /></span>
                  <h3>Software for {ind.title.toLowerCase()}</h3>
                  <p>{ind.summary}</p>
                </Link>
              )}
              {svcs.map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <SectionHead title="Keep reading" action={<Link href="/insights" className="text-link" style={{ marginTop: 0 }}>All articles</Link>} />
          <div className="grid grid--posts">{more.map((m) => <PostCard key={m.slug} p={m} />)}</div>
        </div>
      </section>
    </>
  );
}
