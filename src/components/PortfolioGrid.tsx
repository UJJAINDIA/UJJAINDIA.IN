"use client";

import Link from "@/components/AppLink";
import { useState } from "react";
import { projects, portfolioCategories } from "@/data/portfolio";

export type LiveProject = { slug: string; title: string; category: string | null; summary: string; tech: string[]; cover: string | null; client: string };
import { ProjectCover } from "./ProjectCover";
import { PHP_MODE, phpProjectHref } from "@/lib/php";

export function PortfolioGrid({ limit, live = [] }: { limit?: number; live?: LiveProject[] }) {
  const [cat, setCat] = useState<string>("All");
  const cats = Array.from(new Set([...live.map((p) => p.category).filter((c): c is string => Boolean(c)), ...portfolioCategories]));
  const liveList = live.filter((p) => cat === "All" || p.category === cat);
  const list = projects.filter((p) => cat === "All" || p.category === cat).slice(0, limit ? Math.max(0, limit - liveList.length) : undefined);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {["All", ...cats].map((c) => (
          <button key={c} type="button" className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {list.length > 0 && <p className="note">{liveList.length ? "Projects marked Demo" : "These are demo projects that"} show the kind of work we do. Real client case studies will replace them.</p>}
      <div className="grid grid--projects" aria-live="polite">
        {liveList.slice(0, limit).map((p) => (
          <article key={`live-${p.slug}`} className="card card--project">
            <div className="card--project__media card--project__media--photo">
              {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span className="card--project__ph" aria-hidden="true">{p.title.slice(0, 1)}</span>}
            </div>
            <div className="card--project__body">
              <p className="card__meta">{[p.client, p.category].filter(Boolean).join(" / ") || "Project"}</p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              {p.tech.length > 0 && <ul className="tags" aria-label="Technology stack">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
              <Link href={PHP_MODE ? phpProjectHref(p.slug) : `/portfolio/${p.slug}`} className="btn btn--ghost btn--sm">View case study<span className="sr-only">: {p.title}</span></Link>
            </div>
          </article>
        ))}
        {list.map((p) => (
          <article key={p.slug} className="card card--project">
            <div className="card--project__media"><ProjectCover project={p} /></div>
            <div className="card--project__body">
              <p className="card__meta">{p.industry} <span aria-hidden="true">/</span> {p.category}{live.length > 0 && <span className="tag-demo">Demo</span>}</p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tags" aria-label="Technology stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link href={`/portfolio/${p.slug}`} className="btn btn--ghost btn--sm">View case study<span className="sr-only">: {p.title}</span></Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
