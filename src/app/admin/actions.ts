"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db, slugify } from "@/lib/db";
import { createSession, destroySession, requireAdmin, adminConfigured } from "@/lib/admin/session";

export type FormState = { error?: string; ok?: string; email?: string } | undefined;

/* ---------- Login with rate limiting ---------- */
const attempts = new Map<string, { n: number; until: number }>();
const WINDOW = 15 * 60 * 1000;

function decodeHash(h: string) {
  return h.startsWith("$2") ? h : Buffer.from(h, "base64").toString("utf8");
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  if (!adminConfigured()) return { error: "The admin panel is not configured yet. Set the admin variables listed in README.md." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const a = attempts.get(ip);
  if (a && a.n >= 5 && a.until > now) return { error: `Too many attempts. Try again in ${Math.ceil((a.until - now) / 60000)} minutes.`, email: String(form.get("email") || "") };

  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const okEmail = email === String(process.env.ADMIN_EMAIL).toLowerCase();
  // Always run bcrypt so response time does not reveal whether the email matched.
  const okPw = await bcrypt.compare(password, decodeHash(process.env.ADMIN_PASSWORD_HASH!));
  if (!okEmail || !okPw) {
    const cur = a && a.until > now ? a : { n: 0, until: now + WINDOW };
    attempts.set(ip, { n: cur.n + 1, until: cur.until });
    return { error: "Email or password is incorrect.", email };
  }
  attempts.delete(ip);
  await createSession(process.env.ADMIN_EMAIL!);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Helpers ---------- */
const ALLOWED = new Map([
  ["image/jpeg", [0xff, 0xd8, 0xff]],
  ["image/png", [0x89, 0x50, 0x4e, 0x47]],
  ["image/gif", [0x47, 0x49, 0x46]],
  ["image/webp", [0x52, 0x49, 0x46, 0x46]],
  ["image/avif", []],
]);
const MAX_BYTES = 4 * 1024 * 1024;

async function saveImage(file: FormDataEntryValue | null, alt = ""): Promise<number | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (file.size > MAX_BYTES) throw new Error("Images must be 4 MB or smaller.");
  const magic = ALLOWED.get(file.type);
  if (!magic) throw new Error("Upload a JPG, PNG, WebP, AVIF or GIF image.");
  const buf = Buffer.from(await file.arrayBuffer());
  if (magic.length && !magic.every((b, i) => buf[i] === b)) throw new Error("That file does not look like a valid image.");
  if (file.type === "image/avif" && buf.subarray(4, 12).toString("latin1").indexOf("ftyp") !== 0) throw new Error("That file does not look like a valid image.");
  const s = (await db())!;
  const [row] = await s<{ id: number }[]>`INSERT INTO images (mime, bytes, alt, data) VALUES (${file.type}, ${file.size}, ${alt}, ${buf}) RETURNING id`;
  return row.id;
}

const str = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);
const intOrNull = (v: string) => (v && /^\d+$/.test(v) ? Number(v) : null);

function refreshPublic(kind: "blog" | "portfolio", slug?: string) {
  const base = kind === "blog" ? "/insights" : "/portfolio";
  revalidatePath(base);
  if (slug) revalidatePath(`${base}/${slug}`);
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
}

async function uniqueSlug(table: "posts" | "projects", wanted: string, id?: number) {
  const s = (await db())!;
  let slug = slugify(wanted), n = 1;
  for (;;) {
    const rows = table === "posts"
      ? await s`SELECT id FROM posts WHERE slug = ${slug} AND id <> ${id ?? 0}`
      : await s`SELECT id FROM projects WHERE slug = ${slug} AND id <> ${id ?? 0}`;
    if (!rows.length) return slug;
    slug = `${slugify(wanted)}-${++n}`;
  }
}

/* ---------- Posts ---------- */
export async function savePost(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  const title = str(form, "title", 200);
  if (title.length < 3) return { error: "Add a title of at least 3 characters." };
  const body = String(form.get("body") ?? "").slice(0, 200_000);
  const published = form.get("published") === "on";
  let cover: number | null = intOrNull(str(form, "cover_image_id"));
  try {
    const up = await saveImage(form.get("cover"), title);
    if (up) cover = up;
  } catch (e) { return { error: (e as Error).message }; }
  if (form.get("remove_cover") === "on") cover = null;
  const slug = await uniqueSlug("posts", str(form, "slug", 100) || title, id ?? undefined);
  const v = {
    slug, title, body, published,
    excerpt: str(form, "excerpt", 400),
    category_id: intOrNull(str(form, "category_id")),
    cover_image_id: cover,
    seo_title: str(form, "seo_title", 70),
    seo_description: str(form, "seo_description", 170),
  };
  let newId = id;
  if (id) {
    const [prev] = await s<{ slug: string; published_at: Date | null }[]>`SELECT slug, published_at FROM posts WHERE id = ${id}`;
    if (!prev) return { error: "This post no longer exists." };
    await s`UPDATE posts SET ${s(v)}, published_at = ${published ? prev.published_at ?? new Date() : prev.published_at}, updated_at = now() WHERE id = ${id}`;
    if (prev.slug !== slug) refreshPublic("blog", prev.slug);
  } else {
    const [row] = await s<{ id: number }[]>`INSERT INTO posts ${s({ ...v, published_at: published ? new Date() : null })} RETURNING id`;
    newId = row.id;
  }
  refreshPublic("blog", slug);
  redirect(`/admin/posts/${newId}?saved=1`);
}

export async function deletePost(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (id) {
    const [p] = await s<{ slug: string }[]>`DELETE FROM posts WHERE id = ${id} RETURNING slug`;
    if (p) refreshPublic("blog", p.slug);
  }
  redirect("/admin/posts?deleted=1");
}

export async function togglePost(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (!id) return;
  const [p] = await s<{ slug: string }[]>`UPDATE posts SET published = NOT published, published_at = COALESCE(published_at, now()), updated_at = now() WHERE id = ${id} RETURNING slug`;
  if (p) refreshPublic("blog", p.slug);
  revalidatePath("/admin/posts");
}

/* ---------- Projects ---------- */
export async function saveProject(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  const title = str(form, "title", 200);
  if (title.length < 3) return { error: "Add a title of at least 3 characters." };
  let cover: number | null = intOrNull(str(form, "cover_image_id"));
  try {
    const up = await saveImage(form.get("cover"), title);
    if (up) cover = up;
  } catch (e) { return { error: (e as Error).message }; }
  if (form.get("remove_cover") === "on") cover = null;
  const slug = await uniqueSlug("projects", str(form, "slug", 100) || title, id ?? undefined);
  const v = {
    slug, title,
    summary: str(form, "summary", 400),
    description: String(form.get("description") ?? "").slice(0, 100_000),
    client: str(form, "client", 120),
    tech: str(form, "tech", 400).split(",").map((t) => t.trim()).filter(Boolean).slice(0, 20),
    category_id: intOrNull(str(form, "category_id")),
    cover_image_id: cover,
    published: form.get("published") === "on",
    sort: Number(str(form, "sort")) || 0,
  };
  let newId = id;
  if (id) {
    const [prev] = await s<{ slug: string }[]>`SELECT slug FROM projects WHERE id = ${id}`;
    if (!prev) return { error: "This project no longer exists." };
    await s`UPDATE projects SET ${s(v)}, updated_at = now() WHERE id = ${id}`;
    if (prev.slug !== slug) refreshPublic("portfolio", prev.slug);
  } else {
    const [row] = await s<{ id: number }[]>`INSERT INTO projects ${s(v)} RETURNING id`;
    newId = row.id;
  }
  refreshPublic("portfolio", slug);
  redirect(`/admin/projects/${newId}?saved=1`);
}

export async function deleteProject(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (id) {
    const [p] = await s<{ slug: string }[]>`DELETE FROM projects WHERE id = ${id} RETURNING slug`;
    if (p) refreshPublic("portfolio", p.slug);
  }
  redirect("/admin/projects?deleted=1");
}

export async function toggleProject(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (!id) return;
  const [p] = await s<{ slug: string }[]>`UPDATE projects SET published = NOT published, updated_at = now() WHERE id = ${id} RETURNING slug`;
  if (p) refreshPublic("portfolio", p.slug);
  revalidatePath("/admin/projects");
}

/* ---------- Categories ---------- */
export async function saveCategory(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = (await db())!;
  const type = str(form, "type") === "portfolio" ? "portfolio" : "blog";
  const name = str(form, "name", 60);
  if (name.length < 2) return { error: "Category names need at least 2 characters." };
  const id = intOrNull(str(form, "id"));
  const slug = slugify(name);
  try {
    if (id) await s`UPDATE categories SET name = ${name}, slug = ${slug} WHERE id = ${id}`;
    else await s`INSERT INTO categories (type, name, slug) VALUES (${type}, ${name}, ${slug})`;
  } catch {
    return { error: `A ${type} category called "${name}" already exists.` };
  }
  refreshPublic(type);
  revalidatePath("/admin/categories");
  return { ok: id ? "Category renamed." : "Category added." };
}

export async function deleteCategory(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (id) await s`DELETE FROM categories WHERE id = ${id}`;
  refreshPublic("blog");
  refreshPublic("portfolio");
  revalidatePath("/admin/categories");
}

/* ---------- Media ---------- */
export async function uploadImage(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  try {
    const id = await saveImage(form.get("file"), str(form, "alt", 200));
    if (!id) return { error: "Choose an image to upload." };
    revalidatePath("/admin/media");
    return { ok: `Uploaded. Use ![${str(form, "alt", 200) || "image"}](/api/media/${id}) in a post or project.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function deleteImage(form: FormData) {
  await requireAdmin();
  const s = (await db())!;
  const id = intOrNull(str(form, "id"));
  if (id) await s`DELETE FROM images WHERE id = ${id}`;
  revalidatePath("/admin/media");
}
