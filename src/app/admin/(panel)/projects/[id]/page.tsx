import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProjectForm, DangerButton, type ProjectValues } from "@/components/admin/forms";
import { deleteProject } from "../../../actions";

export const metadata = { title: "Edit project" };

export default async function EditProject({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const s = (await db())!;
  const [p] = await s<(ProjectValues & { id: number })[]>`SELECT id, title, slug, summary, description, client, tech, category_id, cover_image_id, published, sort FROM projects WHERE id = ${id}`;
  if (!p) notFound();
  const cats = await s<{ id: number; name: string }[]>`SELECT id, name FROM categories WHERE type = 'portfolio' ORDER BY name`;
  const saved = Boolean((await searchParams).saved);
  return (
    <>
      <header className="adm-head">
        <div><Link href="/admin/projects" className="adm-back">Portfolio</Link><h1>Edit project</h1></div>
        <div className="adm-head__actions">
          {p.published && <a className="btn btn--ghost btn--sm" href={`/portfolio/${p.slug}`} target="_blank" rel="noopener noreferrer">View on site</a>}
          <DangerButton action={deleteProject} id={p.id} label="Delete project" />
        </div>
      </header>
      <ProjectForm key={p.slug + String(saved)} project={p} categories={cats} saved={saved} />
    </>
  );
}
