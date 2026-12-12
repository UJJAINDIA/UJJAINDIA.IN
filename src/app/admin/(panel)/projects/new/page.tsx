import Link from "@/components/AppLink";
import { db } from "@/lib/db";
import { ProjectForm } from "@/components/admin/forms";

export const metadata = { title: "New project" };

export default async function NewProject() {
  const s = (await db())!;
  const cats = await s<{ id: number; name: string }[]>`SELECT id, name FROM categories WHERE type = 'portfolio' ORDER BY name`;
  return (
    <>
      <header className="adm-head"><div><Link href="/admin/projects" className="adm-back">Portfolio</Link><h1>New project</h1></div></header>
      <ProjectForm categories={cats} project={{ title: "", slug: "", summary: "", description: "", client: "", tech: [], category_id: null, cover_image_id: null, published: false, sort: 0 }} />
    </>
  );
}
