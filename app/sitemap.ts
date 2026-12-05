import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { getAllPosts } from "@/lib/actions";
import { getProgrammaticPages } from "@/lib/growth-actions";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/sexual-treatment-in-delhi", priority: 0.95, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/appointments", priority: 0.9, changeFrequency: "weekly" },
    { path: "/appointments/online", priority: 0.85, changeFrequency: "weekly" },
    { path: "/appointments/offline", priority: 0.85, changeFrequency: "weekly" },
    { path: "/treatments/hiv-treatment", priority: 0.9, changeFrequency: "weekly" },
    { path: "/treatments/prep-pep", priority: 0.9, changeFrequency: "weekly" },
    { path: "/treatments/sti-testing", priority: 0.85, changeFrequency: "weekly" },
    { path: "/treatments/erectile-dysfunction", priority: 0.85, changeFrequency: "weekly" },
    { path: "/treatments/premature-ejaculation", priority: 0.85, changeFrequency: "weekly" },
    { path: "/treatments/low-libido", priority: 0.8, changeFrequency: "weekly" },
    { path: "/treatments/performance-anxiety", priority: 0.8, changeFrequency: "weekly" },
    { path: "/services/vip-consultation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/doctors", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faqs", priority: 0.8, changeFrequency: "weekly" },
    { path: "/resources", priority: 0.85, changeFrequency: "daily" },
    { path: "/vlog", priority: 0.75, changeFrequency: "weekly" },
    { path: "/testimonials", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.75, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Include dynamic blog posts from Postgres + static fallback posts
  const dbPosts = await getAllPosts().catch(() => []);
  const seen = new Set<string>();

  for (const post of dbPosts) {
    if (!post.slug || seen.has(post.slug)) continue;
    seen.add(post.slug);
    entries.push({
      url: `${SITE_URL}/resources/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const post of blogPosts) {
    if (!post.slug || seen.has(post.slug)) continue;
    seen.add(post.slug);
    entries.push({
      url: `${SITE_URL}/resources/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  // Include programmatic local SEO pages (/care/[slug])
  const progPages = await getProgrammaticPages().catch(() => []);
  for (const p of progPages) {
    if (!p.slug) continue;
    entries.push({
      url: `${SITE_URL}/care/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
