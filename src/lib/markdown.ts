import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

/** Markdown from the admin editor, rendered to HTML and sanitised before it reaches the page. */
export function renderMarkdown(md: string) {
  const raw = marked.parse(md || "", { async: false, gfm: true, breaks: false }) as string;
  return sanitizeHtml(raw, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2", "figure", "figcaption"]),
    allowedAttributes: { a: ["href", "title", "target", "rel"], img: ["src", "alt", "title", "width", "height", "loading"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tag, attribs) => ({ tagName: "a", attribs: /^https?:/.test(attribs.href || "") ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs }),
      img: (tag, attribs) => ({ tagName: "img", attribs: { ...attribs, loading: "lazy" } }),
    },
  });
}

export const readingMinutes = (md: string) => Math.max(1, Math.round((md || "").split(/\s+/).filter(Boolean).length / 220));
