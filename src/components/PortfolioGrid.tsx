"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, portfolioCategories, type PortfolioCategory } from "@/data/portfolio";
import { ProjectCover } from "./ProjectCover";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const [cat, setCat] = useState<PortfolioCategory | "All">("All");
  const list = projects.filter((p) => cat === "All" || p.category === cat).slice(0, limit);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {(["All", ...portfolioCategories] as const).map((c) => (
          <button key={c} type="button" className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <p className="note">These are demo projects that show the kind of work we do. Real client case studies will replace them.</p>
      <div className="grid grid--projects" aria-live="polite">
        {list.map((p) => (
          <article key={p.slug} className="card card--project">
            <div className="card--project__media"><ProjectCover project={p} /></div>
            <div className="card--project__body">
              <p className="card__meta">{p.industry} <span aria-hidden="true">/</span> {p.category}</p>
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
