import Link from "@/components/AppLink";
import { db } from "@/lib/db";
import { toggleProject, deleteProject } from "../../actions";
import { DangerButton } from "@/components/admin/forms";

export const metadata = { title: "Portfolio projects" };

export default async function List({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q || "").trim().slice(0, 100);
  const status = sp.status === "published" ? true : sp.status === "draft" ? false : null;
  const s = (await db())!;
  const rows = await s<{ id: number; title: string; slug: string; published: boolean; updated_at: Date; category: string | null; cover_image_id: number | null }[]>`
    SELECT t.id, t.title, t.slug, t.published, t.updated_at, t.cover_image_id, c.name AS category
    FROM projects t LEFT JOIN categories c ON c.id = t.category_id
    WHERE (${q} = '' OR t.title ILIKE ${"%" + q + "%"}) AND (${status}::boolean IS NULL OR t.published = ${status})
    ORDER BY t.updated_at DESC LIMIT 200`;
  return (
    <>
      <header className="adm-head">
        <div><h1>Portfolio projects</h1><p>{rows.length} shown. Drafts stay hidden from the website until you publish them.</p></div>
        <Link href="/admin/projects/new" className="btn btn--red btn--sm">New project</Link>
      </header>
      {sp.deleted && <p className="adm-alert adm-alert--ok">Deleted.</p>}
      <form className="adm-filter" role="search">
        <input name="q" defaultValue={q} placeholder="Search by title" aria-label="Search by title" />
        <select name="status" defaultValue={sp.status || ""} aria-label="Status">
          <option value="">All</option><option value="published">Published</option><option value="draft">Drafts</option>
        </select>
        <button className="btn btn--ghost btn--sm" type="submit">Filter</button>
      </form>
      <section className="adm-card">
        {rows.length === 0 ? <p className="adm-empty">No projects found. <Link href="/admin/projects/new">Create one</Link>.</p> : (
          <table className="adm-table">
            <thead><tr><th></th><th>Title</th><th>Category</th><th>Status</th><th>Updated</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="adm-thumb">{r.cover_image_id ? <img src={`/api/media/${r.cover_image_id}`} alt="" /> : <span />}</td>
                  <td><Link href={`/admin/projects/${r.id}`} className="adm-title">{r.title}</Link><small>/{r.slug}</small></td>
                  <td>{r.category ?? "None"}</td>
                  <td>
                    <form action={toggleProject}><input type="hidden" name="id" value={r.id} />
                      <button type="submit" className={`adm-badge adm-badge--btn${r.published ? " is-live" : ""}`} title={r.published ? "Click to unpublish" : "Click to publish"}>{r.published ? "Published" : "Draft"}</button>
                    </form>
                  </td>
                  <td>{r.updated_at.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</td>
                  <td className="adm-row-actions">
                    {r.published && <a href={`/portfolio/${r.slug}`} target="_blank" rel="noopener noreferrer">View</a>}
                    <Link href={`/admin/projects/${r.id}`}>Edit</Link>
                    <DangerButton action={deleteProject} id={r.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
