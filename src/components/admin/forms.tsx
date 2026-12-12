"use client";

import { startTransition, useActionState, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { marked } from "marked";
import { login, savePost, saveProject, saveCategory, uploadImage, type FormState } from "@/app/admin/actions";

type Cat = { id: number; name: string };

/** Submits without React's automatic form reset, so typed values survive a validation error. */
const keepValues = (action: (f: FormData) => void) => (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  startTransition(() => action(f));
};

function Submit({ children, className = "btn btn--red", busy }: { children: React.ReactNode; className?: string; busy?: boolean }) {
  const status = useFormStatus();
  const pending = busy ?? status.pending;
  return <button type="submit" className={className} disabled={pending} aria-busy={pending}>{pending ? "Saving…" : children}</button>;
}

function Msg({ state }: { state: FormState }) {
  if (!state) return null;
  if (state.error) return <p className="adm-alert adm-alert--err" role="alert">{state.error}</p>;
  if (state.ok) return <p className="adm-alert adm-alert--ok" role="status">{state.ok}</p>;
  return null;
}

export function LoginForm() {
  const [state, action] = useActionState(login, undefined);
  return (
    <form action={action} className="adm-form">
      <Msg state={state} />
      <label>Email<input name="email" type="email" autoComplete="username" required defaultValue={state?.email} key={state?.email} /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <Submit>Sign in</Submit>
    </form>
  );
}

function Counter({ value, max, ideal }: { value: string; max: number; ideal: [number, number] }) {
  const n = value.length;
  const cls = n === 0 ? "" : n < ideal[0] || n > ideal[1] ? " is-warn" : " is-ok";
  return <span className={`adm-count${cls}`}>{n}/{max}</span>;
}

/** Markdown textarea with a sandboxed live preview. */
function MarkdownField({ name, label, initial }: { name: string; label: string; initial: string }) {
  const [val, setVal] = useState(initial);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const html = useMemo(() => (tab === "preview" ? (marked.parse(val || "", { async: false }) as string) : ""), [val, tab]);
  const ta = useRef<HTMLTextAreaElement>(null);
  const wrap = (before: string, after = before) => {
    const el = ta.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const next = val.slice(0, a) + before + val.slice(a, b) + after + val.slice(b);
    setVal(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + before.length, b + before.length); });
  };
  return (
    <div className="adm-md">
      <div className="adm-md__bar">
        <span className="adm-md__label">{label}</span>
        <div className="adm-md__tools" role="toolbar" aria-label="Formatting">
          <button type="button" onClick={() => wrap("## ", "")}>H2</button>
          <button type="button" onClick={() => wrap("**")}><b>B</b></button>
          <button type="button" onClick={() => wrap("_")}><i>I</i></button>
          <button type="button" onClick={() => wrap("[", "](https://)")}>Link</button>
          <button type="button" onClick={() => wrap("\n- ", "")}>List</button>
        </div>
        <div className="adm-md__tabs">
          <button type="button" className={tab === "write" ? "is-on" : ""} onClick={() => setTab("write")}>Write</button>
          <button type="button" className={tab === "preview" ? "is-on" : ""} onClick={() => setTab("preview")}>Preview</button>
        </div>
      </div>
      <textarea ref={ta} name={name} value={val} onChange={(e) => setVal(e.target.value)} rows={18} hidden={tab !== "write"} placeholder="Write in Markdown. Use ## for headings, **bold**, - lists and ![alt](/api/media/ID) for images." />
      {tab === "preview" && (
        <iframe className="adm-md__preview" title="Preview" sandbox="" srcDoc={`<style>body{font:16px/1.65 system-ui,sans-serif;color:#16181d;padding:8px 14px;max-width:70ch}img{max-width:100%;border-radius:10px}a{color:#d7151f}</style>${html}`} />
      )}
    </div>
  );
}

function CoverField({ current }: { current: number | null }) {
  const [preview, setPreview] = useState<string | null>(current ? `/api/media/${current}` : null);
  useEffect(() => () => { if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);
  return (
    <div className="adm-cover">
      <span className="adm-label">Cover image</span>
      <div className="adm-cover__box">
        {preview ? <img src={preview} alt="" /> : <span>No image yet</span>}
      </div>
      <input type="hidden" name="cover_image_id" value={current ?? ""} />
      <input type="file" name="cover" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPreview(URL.createObjectURL(f)); }} />
      <small>JPG, PNG, WebP, AVIF or GIF, up to 4 MB. Wide images (1600 × 900) look best.</small>
      {current && <label className="adm-check"><input type="checkbox" name="remove_cover" /> Remove current image</label>}
    </div>
  );
}

export type PostValues = { id?: number; title: string; slug: string; excerpt: string; body: string; category_id: number | null; cover_image_id: number | null; seo_title: string; seo_description: string; published: boolean };

export function PostForm({ post, categories, saved }: { post: PostValues; categories: Cat[]; saved?: boolean }) {
  const [state, action, busy] = useActionState(savePost, saved ? { ok: "Saved." } : undefined);
  const [seoT, setSeoT] = useState(post.seo_title);
  const [seoD, setSeoD] = useState(post.seo_description);
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  return (
    <form onSubmit={keepValues(action)} className="adm-form adm-grid">
      <div className="adm-grid__main">
        <Msg state={state} />
        {post.id && <input type="hidden" name="id" value={post.id} />}
        <label>Title<input name="title" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} /></label>
        <label>URL slug <small>Leave blank to create one from the title.</small><input name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} maxLength={100} placeholder="e.g. choosing-an-erp" /></label>
        <label>Excerpt <small>Shown on the blog list.</small><textarea name="excerpt" defaultValue={post.excerpt} rows={3} maxLength={400} /></label>
        <MarkdownField name="body" label="Article" initial={post.body} />
        <fieldset className="adm-seo">
          <legend>Search engine listing</legend>
          <label>SEO title <Counter value={seoT} max={70} ideal={[30, 60]} /><input name="seo_title" value={seoT} onChange={(e) => setSeoT(e.target.value)} maxLength={70} placeholder={title} /></label>
          <label>Meta description <Counter value={seoD} max={170} ideal={[110, 160]} /><textarea name="seo_description" value={seoD} onChange={(e) => setSeoD(e.target.value)} rows={3} maxLength={170} /></label>
          <div className="adm-serp" aria-label="Search result preview">
            <span className="adm-serp__url">ujjaindia.in › insights › {slug || "new-post"}</span>
            <span className="adm-serp__t">{seoT || title || "Post title"}</span>
            <span className="adm-serp__d">{seoD || "Add a meta description so search engines show a clear summary of this post."}</span>
          </div>
        </fieldset>
      </div>
      <aside className="adm-grid__side">
        <div className="adm-panel">
          <label className="adm-switch"><input type="checkbox" name="published" defaultChecked={post.published} /> <span>Published</span></label>
          <label>Category
            <select name="category_id" defaultValue={post.category_id ?? ""}>
              <option value="">No category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <Submit busy={busy}>{post.id ? "Save changes" : "Create post"}</Submit>
        </div>
        <div className="adm-panel"><CoverField current={post.cover_image_id} /></div>
      </aside>
    </form>
  );
}

export type ProjectValues = { id?: number; title: string; slug: string; summary: string; description: string; client: string; tech: string[]; category_id: number | null; cover_image_id: number | null; published: boolean; sort: number };

export function ProjectForm({ project, categories, saved }: { project: ProjectValues; categories: Cat[]; saved?: boolean }) {
  const [state, action, busy] = useActionState(saveProject, saved ? { ok: "Saved." } : undefined);
  return (
    <form onSubmit={keepValues(action)} className="adm-form adm-grid">
      <div className="adm-grid__main">
        <Msg state={state} />
        {project.id && <input type="hidden" name="id" value={project.id} />}
        <label>Project name<input name="title" defaultValue={project.title} required maxLength={200} /></label>
        <label>URL slug <small>Leave blank to create one from the name.</small><input name="slug" defaultValue={project.slug} maxLength={100} /></label>
        <label>Short summary <small>One or two sentences for the portfolio grid.</small><textarea name="summary" defaultValue={project.summary} rows={3} maxLength={400} /></label>
        <MarkdownField name="description" label="Full description" initial={project.description} />
      </div>
      <aside className="adm-grid__side">
        <div className="adm-panel">
          <label className="adm-switch"><input type="checkbox" name="published" defaultChecked={project.published} /> <span>Published</span></label>
          <label>Category
            <select name="category_id" defaultValue={project.category_id ?? ""}>
              <option value="">No category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>Client <small>Optional</small><input name="client" defaultValue={project.client} maxLength={120} /></label>
          <label>Technologies <small>Comma separated</small><input name="tech" defaultValue={project.tech.join(", ")} maxLength={400} placeholder="Next.js, Node.js, PostgreSQL" /></label>
          <label>Display order <small>Lower numbers show first</small><input name="sort" type="number" defaultValue={project.sort} /></label>
          <Submit busy={busy}>{project.id ? "Save changes" : "Create project"}</Submit>
        </div>
        <div className="adm-panel"><CoverField current={project.cover_image_id} /></div>
      </aside>
    </form>
  );
}

export function CategoryForm({ type, id, name }: { type: "blog" | "portfolio"; id?: number; name?: string }) {
  const [state, action] = useActionState(saveCategory, undefined);
  return (
    <form action={action} className="adm-inline">
      <input type="hidden" name="type" value={type} />
      {id && <input type="hidden" name="id" value={id} />}
      <input name="name" defaultValue={name} placeholder={id ? "" : "New category name"} aria-label={id ? `Rename ${name}` : `New ${type} category`} required maxLength={60} />
      <Submit className="btn btn--ghost btn--sm">{id ? "Rename" : "Add"}</Submit>
      <Msg state={state} />
    </form>
  );
}

export function UploadForm() {
  const [state, action] = useActionState(uploadImage, undefined);
  return (
    <form action={action} className="adm-form adm-upload">
      <label>Image<input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" required /></label>
      <label>Alt text <small>Describe the image for screen readers and search.</small><input name="alt" maxLength={200} /></label>
      <Submit>Upload</Submit>
      <Msg state={state} />
    </form>
  );
}

/** Two-step delete: the first click arms the button, the second submits. */
export function DangerButton({ action, id, label = "Delete" }: { action: (f: FormData) => Promise<void>; id: number; label?: string }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);
  return (
    <form action={action} onSubmit={(e) => { if (!armed) { e.preventDefault(); setArmed(true); } }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className={`adm-danger${armed ? " is-armed" : ""}`}>{armed ? "Click again to confirm" : label}</button>
    </form>
  );
}
