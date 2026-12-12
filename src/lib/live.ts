import "server-only";
import { publishedProjects, publishedPosts, mediaUrl } from "./content";
import { readingMinutes } from "./markdown";
import type { LiveProject } from "@/components/PortfolioGrid";

export async function liveProjects(): Promise<LiveProject[]> {
  return (await publishedProjects()).map((p) => ({ slug: p.slug, title: p.title, category: p.category, summary: p.summary, tech: p.tech, cover: mediaUrl(p.cover_image_id), client: p.client }));
}

export type CardPost = { slug: string; title: string; category: string; excerpt: string; date: string; readMinutes: number; cover?: string | null };

export async function livePosts(): Promise<CardPost[]> {
  return (await publishedPosts()).map((p) => ({
    slug: p.slug, title: p.title, category: p.category || "Insights", excerpt: p.excerpt,
    date: (p.published_at ?? p.updated_at).toISOString(), readMinutes: readingMinutes(p.body), cover: mediaUrl(p.cover_image_id),
  }));
}
