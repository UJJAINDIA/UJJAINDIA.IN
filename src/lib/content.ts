import "server-only";
import { db } from "./db";
import { renderMarkdown } from "./markdown";

export type DbPost = {
  id: number; slug: string; title: string; excerpt: string; body: string; category: string | null; category_slug: string | null;
  cover_image_id: number | null; seo_title: string; seo_description: string; published: boolean; published_at: Date | null; updated_at: Date;
};
export type DbProject = {
  id: number; slug: string; title: string; summary: string; description: string; client: string; tech: string[];
  category: string | null; cover_image_id: number | null; published: boolean; sort: number; updated_at: Date;
};

/** Never let a database outage take the public site down: fall back to an empty list. */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try { return await fn(); } catch (e) { console.error("[content]", (e as Error).message); return fallback; }
}

export const mediaUrl = (id: number | null) => (id ? `/api/media/${id}` : null);

export async function publishedPosts(): Promise<DbPost[]> {
  return safe(async () => {
    const s = await db();
    if (!s) return [];
    return s<DbPost[]>`SELECT p.*, c.name AS category, c.slug AS category_slug FROM posts p LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.published ORDER BY p.published_at DESC NULLS LAST LIMIT 200`;
  }, []);
}

export async function publishedPost(slug: string) {
  return safe(async () => {
    const s = await db();
    if (!s) return null;
    const [p] = await s<DbPost[]>`SELECT p.*, c.name AS category, c.slug AS category_slug FROM posts p LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.published AND p.slug = ${slug} LIMIT 1`;
    return p ? { ...p, html: renderMarkdown(p.body) } : null;
  }, null);
}

export async function publishedProjects(): Promise<DbProject[]> {
  return safe(async () => {
    const s = await db();
    if (!s) return [];
    return s<DbProject[]>`SELECT p.*, c.name AS category FROM projects p LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.published ORDER BY p.sort, p.created_at DESC LIMIT 200`;
  }, []);
}

export async function publishedProject(slug: string) {
  return safe(async () => {
    const s = await db();
    if (!s) return null;
    const [p] = await s<DbProject[]>`SELECT p.*, c.name AS category FROM projects p LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.published AND p.slug = ${slug} LIMIT 1`;
    return p ? { ...p, html: renderMarkdown(p.description) } : null;
  }, null);
}
