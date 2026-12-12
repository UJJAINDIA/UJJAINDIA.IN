import { db } from "@/lib/db";
import { CategoryForm, DangerButton } from "@/components/admin/forms";
import { deleteCategory } from "../../actions";

export const metadata = { title: "Categories" };

export default async function Categories() {
  const s = (await db())!;
  const rows = await s<{ id: number; type: "blog" | "portfolio"; name: string; used: number }[]>`
    SELECT c.id, c.type, c.name,
      (SELECT count(*)::int FROM posts p WHERE p.category_id = c.id) + (SELECT count(*)::int FROM projects p WHERE p.category_id = c.id) AS used
    FROM categories c ORDER BY c.type, c.name`;
  return (
    <>
      <header className="adm-head"><div><h1>Categories</h1><p>Deleting a category keeps its posts and projects; they just become uncategorised.</p></div></header>
      <div className="adm-cols">
        {(["blog", "portfolio"] as const).map((type) => (
          <section key={type} className="adm-card">
            <h2>{type === "blog" ? "Blog categories" : "Portfolio categories"}</h2>
            <CategoryForm type={type} />
            <ul className="adm-cats">
              {rows.filter((r) => r.type === type).map((r) => (
                <li key={r.id}>
                  <CategoryForm type={type} id={r.id} name={r.name} />
                  <small>{r.used} item{r.used === 1 ? "" : "s"}</small>
                  <DangerButton action={deleteCategory} id={r.id} />
                </li>
              ))}
              {rows.filter((r) => r.type === type).length === 0 && <li className="adm-empty">No categories yet.</li>}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
