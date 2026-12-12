import { db } from "@/lib/db";
import { UploadForm, DangerButton } from "@/components/admin/forms";
import { deleteImage } from "../../actions";

export const metadata = { title: "Images" };

export default async function Media() {
  const s = (await db())!;
  const rows = await s<{ id: number; alt: string; bytes: number; mime: string; created_at: Date }[]>`SELECT id, alt, bytes, mime, created_at FROM images ORDER BY id DESC LIMIT 300`;
  return (
    <>
      <header className="adm-head"><div><h1>Images</h1><p>Upload images to use inside posts and projects. Copy the Markdown line under an image and paste it into the editor.</p></div></header>
      <section className="adm-card"><UploadForm /></section>
      <section className="adm-media">
        {rows.map((r) => (
          <figure key={r.id} className="adm-media__item">
            <img src={`/api/media/${r.id}`} alt={r.alt} loading="lazy" />
            <figcaption>
              <code>![{r.alt || "image"}](/api/media/{r.id})</code>
              <small>{(r.bytes / 1024).toFixed(0)} KB · {r.mime.replace("image/", "").toUpperCase()}</small>
              <DangerButton action={deleteImage} id={r.id} />
            </figcaption>
          </figure>
        ))}
        {rows.length === 0 && <p className="adm-empty">No images uploaded yet.</p>}
      </section>
    </>
  );
}
