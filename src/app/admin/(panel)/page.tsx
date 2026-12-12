import Link from "@/components/AppLink";
import { db } from "@/lib/db";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const s = (await db())!;
  const [c] = await s<{ posts: number; live_posts: number; projects: number; live_projects: number; images: number; cats: number }[]>`
    SELECT (SELECT count(*)::int FROM posts) posts, (SELECT count(*)::int FROM posts WHERE published) live_posts,
           (SELECT count(*)::int FROM projects) projects, (SELECT count(*)::int FROM projects WHERE published) live_projects,
           (SELECT count(*)::int FROM images) images, (SELECT count(*)::int FROM categories) cats`;
  const recent = await s<{ id: number; title: string; published: boolean; updated_at: Date; kind: string }[]>`
    (SELECT id, title, published, updated_at, 'posts' kind FROM posts) UNION ALL (SELECT id, title, published, updated_at, 'projects' kind FROM projects)
    ORDER BY updated_at DESC LIMIT 8`;
  const tiles = [
    { label: "Blog posts", value: c.posts, sub: `${c.live_posts} published`, href: "/admin/posts" },
    { label: "Portfolio projects", value: c.projects, sub: `${c.live_projects} published`, href: "/admin/projects" },
    { label: "Categories", value: c.cats, sub: "Blog and portfolio", href: "/admin/categories" },
    { label: "Images", value: c.images, sub: "In the library", href: "/admin/media" },
  ];
  return (
    <>
      <header className="adm-head">
        <div><h1>Dashboard</h1><p>Everything you publish here appears on the website straight away.</p></div>
        <div className="adm-head__actions">
          <Link href="/admin/posts/new" className="btn btn--red btn--sm">New post</Link>
          <Link href="/admin/projects/new" className="btn btn--ghost btn--sm">New project</Link>
        </div>
      </header>
      <div className="adm-tiles">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="adm-tile"><small>{t.label}</small><b>{t.value}</b><span>{t.sub}</span></Link>
        ))}
      </div>
      <section className="adm-card">
        <h2>Recently edited</h2>
        {recent.length === 0 ? <p className="adm-empty">Nothing yet. Create your first blog post or portfolio project to see it here.</p> : (
          <table className="adm-table">
            <thead><tr><th>Title</th><th>Type</th><th>Status</th><th>Updated</th></tr></thead>
            <tbody>
              {recent.map((r) => (
                <tr key={r.kind + r.id}>
                  <td><Link href={`/admin/${r.kind}/${r.id}`}>{r.title}</Link></td>
                  <td>{r.kind === "posts" ? "Blog post" : "Project"}</td>
                  <td><span className={`adm-badge${r.published ? " is-live" : ""}`}>{r.published ? "Published" : "Draft"}</span></td>
                  <td>{r.updated_at.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
