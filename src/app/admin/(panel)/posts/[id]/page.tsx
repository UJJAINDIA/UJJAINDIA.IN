import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PostForm, DangerButton, type PostValues } from "@/components/admin/forms";
import { deletePost } from "../../../actions";

export const metadata = { title: "Edit post" };

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const s = (await db())!;
  const [post] = await s<(PostValues & { id: number })[]>`SELECT id, title, slug, excerpt, body, category_id, cover_image_id, seo_title, seo_description, published FROM posts WHERE id = ${id}`;
  if (!post) notFound();
  const cats = await s<{ id: number; name: string }[]>`SELECT id, name FROM categories WHERE type = 'blog' ORDER BY name`;
  return (
    <>
      <header className="adm-head">
        <div><Link href="/admin/posts" className="adm-back">Blog posts</Link><h1>Edit post</h1></div>
        <div className="adm-head__actions">
          {post.published && <a className="btn btn--ghost btn--sm" href={`/insights/${post.slug}`} target="_blank" rel="noopener noreferrer">View on site</a>}
          <DangerButton action={deletePost} id={post.id} label="Delete post" />
        </div>
      </header>
      <PostForm key={post.slug + String((await searchParams).saved)} post={post} categories={cats} saved={Boolean((await searchParams).saved)} />
    </>
  );
}
