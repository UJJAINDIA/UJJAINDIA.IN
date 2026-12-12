"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PostCard } from "./PostCard";

export type PostSummary = { slug: string; title: string; category: string; excerpt: string; date: string; readMinutes: number; industry?: string; tags?: string[]; keyword?: string; cover?: string | null };

const PAGE = 12;
const norm = (s: string) => s.toLowerCase();

/** Searchable, filterable article grid. Every card is in the HTML for search engines; extra cards are revealed with "Show more". */
export function BlogIndex({ posts, categories }: { posts: PostSummary[]; categories: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [limit, setLimit] = useState(PAGE);

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: posts.length };
    posts.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [posts]);

  const list = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!terms.length) return true;
      const hay = norm([p.title, p.excerpt, p.category, p.keyword ?? "", ...(p.tags ?? [])].join(" "));
      return terms.every((t) => hay.includes(t));
    });
  }, [posts, q, cat]);

  const pick = (c: string) => { setCat(c); setLimit(PAGE); };

  return (
    <div className="bindex">
      <div className="bindex__bar">
        <label className="bindex__search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} placeholder="Search articles, for example ERP, app cost or healthcare" />
          {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search"><X size={16} /></button>}
        </label>
        <div className="bindex__chips" role="tablist" aria-label="Filter by topic">
          {["All", ...categories.filter((c) => counts[c])].map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className="bchip" onClick={() => pick(c)}>
              {c}<span>{counts[c]}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="bindex__count" aria-live="polite">{list.length === posts.length ? `${posts.length} articles` : `${list.length} of ${posts.length} articles`}</p>
      {list.length ? (
        <div className="grid grid--posts">
          {list.map((p, i) => <div key={p.slug} className="bindex__item" hidden={i >= limit}><PostCard p={p} /></div>)}
        </div>
      ) : (
        <div className="bindex__empty">
          <p>No articles match &ldquo;{q}&rdquo;{cat !== "All" ? ` in ${cat}` : ""}.</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setQ(""); pick("All"); }}>Show all articles</button>
        </div>
      )}
      {list.length > limit && (
        <div className="bindex__more">
          <button type="button" className="btn btn--red" onClick={() => setLimit((n) => n + PAGE)}>Show more articles</button>
        </div>
      )}
    </div>
  );
}
