"use client";

/* Content that the PHP admin panel publishes. Loaded in the browser from the PHP API (api/*.php),
   so the rest of the site can stay plain HTML on any PHP + MySQL host. */
import Link from "@/components/AppLink";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { PortfolioGrid, type LiveProject } from "./PortfolioGrid";
import { phpPostHref } from "@/lib/php";

type ApiPost = { slug: string; title: string; category: string | null; excerpt: string; date: string; read_minutes: number; cover: string | null; body?: string; seo_title?: string; seo_description?: string };
type ApiProject = LiveProject & { body?: string };

function useApi<T>(url: string | null) {
  const [state, setState] = useState<{ data?: T; error?: number; loading: boolean }>({ loading: Boolean(url) });
  useEffect(() => {
    if (!url) return;
    let live = true;
    fetch(url, { headers: { Accept: "application/json" } })
      .then(async (r) => { if (!r.ok) throw r.status; return (await r.json()) as T; })
      .then((data) => live && setState({ data, loading: false }))
      .catch((e) => live && setState({ error: typeof e === "number" ? e : 0, loading: false }));
    return () => { live = false; };
  }, [url]);
  return state;
}

const fmtDate = (d: string, month: "short" | "long" = "short") => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month, year: "numeric" });
const toHtml = (md: string) => DOMPurify.sanitize(marked.parse(md, { async: false }) as string, { FORBID_TAGS: ["style", "form", "input"] });

function Card({ p }: { p: ApiPost }) {
  return (
    <article className={`card card--post${p.cover ? " card--post-img" : ""}`}>
      {p.cover && <img className="card--post__img" src={p.cover} alt="" loading="lazy" />}
      <p className="card__meta">{p.category || "Insights"}</p>
      <h3><Link href={phpPostHref(p.slug)} className="stretched">{p.title}</Link></h3>
      <p>{p.excerpt}</p>
      <p className="card__foot"><time dateTime={p.date}>{fmtDate(p.date)}</time><span>{p.read_minutes} min read</span></p>
    </article>
  );
}

/** "Latest" block on the Insights page with posts from the admin panel. Renders nothing when there are none. */
export function PhpLatestPosts() {
  const { data } = useApi<ApiPost[]>("/api/posts.php");
  if (!data?.length) return null;
  return (
    <div style={{ marginBottom: 56 }}>
      <h2 className="section-title" style={{ fontSize: "1.4rem", marginBottom: 20 }}>Latest</h2>
      <div className="grid grid--posts">{data.map((p) => <Card key={p.slug} p={p} />)}</div>
    </div>
  );
}

/** Portfolio grid with admin-panel projects first, then the built-in ones. */
export function PhpPortfolioGrid({ limit }: { limit?: number }) {
  const { data } = useApi<ApiProject[]>("/api/projects.php");
  return <PortfolioGrid limit={limit} live={data ?? []} />;
}

function Loading() {
  return <section className="section"><div className="container"><p className="section-lede" role="status">Loading…</p></div></section>;
}

function Missing({ what, back }: { what: string; back: string }) {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">This {what} isn't available</h1>
        <p className="section-lede">It may have been unpublished or the link is wrong.</p>
        <Link href={back} className="btn btn--red">See all {what === "article" ? "insights" : "projects"}</Link>
      </div>
    </section>
  );
}

function Hero({ crumb, crumbHref, title, lede, children }: { crumb: string; crumbHref: string; title: string; lede: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/">Home</Link></li><li><Link href={crumbHref}>{crumb}</Link></li><li><span aria-current="page">{title}</span></li></ol></nav>
          <h1 className="page-hero__title">{title}</h1>
          {lede && <p className="page-hero__lede">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

function useTitle(title?: string, description?: string) {
  useEffect(() => {
    if (!title) return;
    document.title = `${title} | UJJAINDIA`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

export function PhpArticle() {
  const slug = useSearchParams().get("slug");
  const { data: p, loading } = useApi<ApiPost>(slug ? `/api/post.php?slug=${encodeURIComponent(slug)}` : null);
  useTitle(p?.seo_title || p?.title, p?.seo_description || p?.excerpt);
  if (loading) return <Loading />;
  if (!p) return <Missing what="article" back="/insights" />;
  return (
    <>
      <Hero crumb="Insights" crumbHref="/insights" title={p.title} lede={p.excerpt}>
        <p className="post-meta">{p.category && <span>{p.category}</span>}<time dateTime={p.date}>{fmtDate(p.date, "long")}</time><span>{p.read_minutes} min read</span></p>
      </Hero>
      {p.cover && <div className="container"><img className="cover-photo" src={p.cover} alt="" /></div>}
      <article className="section" style={{ paddingTop: 16 }}>
        <div className="container prose prose--db" dangerouslySetInnerHTML={{ __html: toHtml(p.body ?? "") }} />
      </article>
    </>
  );
}

export function PhpProject() {
  const slug = useSearchParams().get("slug");
  const { data: d, loading } = useApi<ApiProject>(slug ? `/api/project.php?slug=${encodeURIComponent(slug)}` : null);
  useTitle(d?.title, d?.summary);
  if (loading) return <Loading />;
  if (!d) return <Missing what="project" back="/portfolio" />;
  return (
    <>
      <Hero crumb="Portfolio" crumbHref="/portfolio" title={d.title} lede={d.summary} />
      {d.cover && <section className="section" style={{ paddingTop: 0 }}><div className="container"><img className="cover-photo" src={d.cover} alt={d.title} /></div></section>}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container detail">
          <div className="prose prose--db" dangerouslySetInnerHTML={{ __html: toHtml(d.body ?? "") }} />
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
