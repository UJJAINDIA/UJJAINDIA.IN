import type { Post, PostCategory } from "../posts";

/** A section: heading, paragraphs separated by blank lines, optional bullet list. */
export type Sec = [heading: string, text: string, list?: string[]];

type Input = {
  slug: string; title: string; category: PostCategory; date: string; keyword: string; excerpt: string;
  intro: string; secs: Sec[]; takeaways: string[]; faqs: [string, string][]; services: string[]; industry?: string; tags: string[];
};

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function post(i: Input): Post {
  const body: Post["body"] = [
    { paragraphs: i.intro.trim().split(/\n\s*\n/).map((t) => t.trim()) },
    ...i.secs.map(([heading, text, list]) => ({ heading, paragraphs: text.trim().split(/\n\s*\n/).map((t) => t.trim()), list })),
  ];
  const total = words(i.intro) + i.secs.reduce((n, [h, t, l]) => n + words(h) + words(t) + (l ? words(l.join(" ")) : 0), 0) + i.faqs.reduce((n, [q, a]) => n + words(q) + words(a), 0);
  return {
    slug: i.slug, title: i.title, category: i.category, excerpt: i.excerpt, date: i.date, readMinutes: Math.max(4, Math.round(total / 170)),
    keyword: i.keyword, tags: i.tags, takeaways: i.takeaways, faqs: i.faqs.map(([q, a]) => ({ q, a })), services: i.services, industry: i.industry, body,
  };
}
