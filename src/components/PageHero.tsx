import Link from "@/components/AppLink";
import type { ReactNode } from "react";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Split } from "./Split";

export type Crumb = { name: string; path: string };

export function PageHero({ crumbs, title, lede, children, aside }: { crumbs: Crumb[]; title: string; lede?: string; children?: ReactNode; aside?: ReactNode }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="page-hero">
      <JsonLd data={breadcrumbLd(all)} />
      <div className="container page-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              {all.map((c, i) => (
                <li key={c.path}>
                  {i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <Split as="h1" className="page-hero__title" text={title} />
          {lede && <p className="page-hero__lede">{lede}</p>}
          {children}
        </div>
        {aside && <div className="page-hero__aside">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ title, lede, id, action }: { title: string; lede?: string; id?: string; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        <Split as="h2" id={id} className="section-title" text={title} />
        {lede && <p className="section-lede">{lede}</p>}
      </div>
      {action}
    </div>
  );
}
