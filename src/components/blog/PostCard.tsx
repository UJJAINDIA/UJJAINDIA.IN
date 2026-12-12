import Link from "@/components/AppLink";
import { BlogCover } from "./BlogCover";

export function PostCard({ p }: { p: { slug: string; title: string; category: string; excerpt: string; date: string; readMinutes: number; cover?: string | null; industry?: string; keyword?: string } }) {
  return (
    <article className="card card--post card--post-img">
      {p.cover ? <img className="card--post__img" src={p.cover} alt="" loading="lazy" /> : <div className="card--post__img"><BlogCover slug={p.slug} category={p.category} industry={p.industry} label={p.category} /></div>}
      <p className="card__meta">{p.category}</p>
      <h3><Link href={`/insights/${p.slug}`} className="stretched">{p.title}</Link></h3>
      <p>{p.excerpt}</p>
      <p className="card__foot">
        <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
        <span>{p.readMinutes} min read</span>
      </p>
    </article>
  );
}
