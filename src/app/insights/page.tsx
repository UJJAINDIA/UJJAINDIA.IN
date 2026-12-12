import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/sections";
import { sortedPosts, postCategories } from "@/data/posts";
import { PageArt } from "@/components/PageArt";

export const metadata = pageMeta({ title: "Insights and blog", path: "/insights", description: "Articles on artificial intelligence, software development, cloud computing, business automation, technology trends and digital transformation." });

export default function InsightsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} title="Insights" lede="Practical guidance for business leaders making technology decisions." aside={<PageArt seed="insights" icon="pen" labels={["Guides", "AI", "Cloud"]} variant="industry" />}>
        <ul className="chips" style={{ marginTop: 28 }} aria-label="Topics">
          {postCategories.map((c) => <li key={c}><a href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{c}</a></li>)}
        </ul>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          {postCategories.map((c) => {
            const list = sortedPosts.filter((p) => p.category === c);
            if (!list.length) return null;
            return (
              <div key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} style={{ marginBottom: 56 }}>
                <h2 className="section-title" style={{ fontSize: "1.4rem", marginBottom: 20 }}>{c}</h2>
                <div className="grid grid--posts">{list.map((p) => <PostCard key={p.slug} p={p} />)}</div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
