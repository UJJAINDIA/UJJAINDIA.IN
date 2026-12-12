import Link from "@/components/AppLink";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHead } from "@/components/PageHero";
import { PostCard } from "@/components/sections";
import { sortedPosts, postCategories } from "@/data/posts";
import { industries } from "@/data/industries";
import { livePosts } from "@/lib/live";
import { PHP_MODE } from "@/lib/php";
import { PhpLatestPosts } from "@/components/PhpLive";
import { BlogCover } from "@/components/blog/BlogCover";
import { BlogIndex, type PostSummary } from "@/components/blog/BlogIndex";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { Icon } from "@/components/Icon";

export const revalidate = 300;

export const metadata = pageMeta({ title: "Insights: software, website, app and AI guides", path: "/insights", description: "Practical guides on website development, mobile apps, AI, ERP, CRM, cloud and software for every industry, from the UJJAINDIA team in Pune." });

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function InsightsPage() {
  const live = await livePosts();
  const all: PostSummary[] = [...live, ...sortedPosts].map((p) => ({ slug: p.slug, title: p.title, category: p.category, excerpt: p.excerpt, date: p.date, readMinutes: p.readMinutes, industry: "industry" in p ? p.industry : undefined, tags: "tags" in p ? p.tags : undefined, keyword: "keyword" in p ? p.keyword : undefined, cover: "cover" in p ? (p.cover as string | null) : undefined }));
  const cats = Array.from(new Set([...postCategories, ...live.map((p) => p.category)]));
  const [feature, ...rest] = sortedPosts;
  const picks = rest.filter((p) => /cost|guide|checklist/i.test(p.slug)).slice(0, 4);
  const guides = sortedPosts.filter((p) => p.industry);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Insights`, url: `${site.url}/insights`, publisher: { "@type": "Organization", name: site.legalName }, blogPost: sortedPosts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/insights/${p.slug}`, datePublished: p.date })) }} />
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} title="Insights and guides" lede={`${sortedPosts.length}+ practical guides on websites, apps, AI and business software for every industry. Written by the engineers who build them.`}>
        <ul className="bhero__stats" aria-label="What you will find">
          <li><Icon name="globe" size={18} />Website guides</li>
          <li><Icon name="smartphone" size={18} />App development</li>
          <li><Icon name="brain" size={18} />AI for business</li>
          <li><Icon name="building" size={18} />{guides.length} industry guides</li>
        </ul>
      </PageHero>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          {PHP_MODE && <PhpLatestPosts />}
          {live.length > 0 && (
            <div style={{ marginBottom: 56 }}>
              <h2 className="section-title" style={{ fontSize: "1.4rem", marginBottom: 20 }}>Latest from our team</h2>
              <div className="grid grid--posts">{live.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}</div>
            </div>
          )}

          <div className="bfeature">
            <article className="bfeature__main">
              <Link href={`/insights/${feature.slug}`} className="bfeature__art" tabIndex={-1} aria-hidden="true"><BlogCover slug={feature.slug} category={feature.category} industry={feature.industry} label="Latest" size="feature" /></Link>
              <div className="bfeature__body">
                <p className="bmeta"><span>{feature.category}</span><time dateTime={feature.date}>{fmt(feature.date)}</time><span>{feature.readMinutes} min read</span></p>
                <h2><Link href={`/insights/${feature.slug}`}>{feature.title}</Link></h2>
                <p>{feature.excerpt}</p>
                <Link href={`/insights/${feature.slug}`} className="text-link">Read the article</Link>
              </div>
            </article>
            <aside className="bfeature__picks" aria-labelledby="picks-title">
              <h2 id="picks-title">Most useful guides</h2>
              <ol>
                {picks.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/insights/${p.slug}`}><span>{p.title}</span><small>{p.readMinutes} min read</small></Link>
                  </li>
                ))}
              </ol>
            </aside>
          </div>

          <BlogIndex posts={all.filter((p) => p.slug !== feature.slug)} categories={cats} />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Guides by industry" lede="Software ideas and checklists written for your sector." />
          <ul className="bind">
            {guides.map((p) => {
              const ind = industries.find((x) => x.slug === p.industry);
              return ind ? (
                <li key={p.slug}>
                  <Link href={`/insights/${p.slug}`}><span className="bind__ic"><Icon name={ind.icon} size={20} /></span><span><strong>{ind.title}</strong><small>{p.keyword}</small></span></Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
