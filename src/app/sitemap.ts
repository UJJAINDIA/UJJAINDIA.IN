export const dynamic = "force-static";
export const revalidate = 3600;
import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { projects } from "@/data/portfolio";
import { posts } from "@/data/posts";
import { publishedPosts, publishedProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [dbPosts, dbProjects] = await Promise.all([publishedPosts(), publishedProjects()]);
  const now = new Date();
  const u = (path: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: "monthly", priority });
  return [
    u("/", 1),
    ...["/about", "/services", "/solutions", "/industries", "/technologies", "/portfolio", "/insights", "/contact"].map((p) => u(p, 0.8)),
    ...["/team", "/careers", "/faqs", "/privacy-policy", "/terms"].map((p) => u(p, 0.4)),
    ...services.map((s) => u(`/services/${s.slug}`, 0.7)),
    ...solutions.map((s) => u(`/solutions/${s.slug}`, 0.7)),
    ...industries.map((s) => u(`/industries/${s.slug}`, 0.6)),
    ...projects.map((s) => u(`/portfolio/${s.slug}`, 0.5)),
    ...posts.map((p) => ({ ...u(`/insights/${p.slug}`, 0.6), lastModified: new Date(p.date) })),
    ...dbPosts.map((p) => ({ ...u(`/insights/${p.slug}`, 0.7), lastModified: p.updated_at })),
    ...dbProjects.map((p) => ({ ...u(`/portfolio/${p.slug}`, 0.6), lastModified: p.updated_at })),
  ];
}
