import Link from "@/components/AppLink";
import { db } from "@/lib/db";
import { PostForm } from "@/components/admin/forms";

export const metadata = { title: "New post" };

export default async function NewPost() {
  const s = (await db())!;
  const cats = await s<{ id: number; name: string }[]>`SELECT id, name FROM categories WHERE type = 'blog' ORDER BY name`;
  return (
    <>
      <header className="adm-head"><div><Link href="/admin/posts" className="adm-back">Blog posts</Link><h1>New post</h1></div></header>
      <PostForm categories={cats} post={{ title: "", slug: "", excerpt: "", body: "", category_id: null, cover_image_id: null, seo_title: "", seo_description: "", published: false }} />
    </>
  );
}
