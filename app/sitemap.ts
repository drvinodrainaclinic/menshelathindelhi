import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { getAllPosts } from "@/lib/actions";
import { getProgrammaticPages } from "@/lib/growth-actions";
import { getAllTreatments } from "@/lib/treatment-actions";
import { SITE_URL } from "@/lib/seo";
import { VIDEOS, ytThumb } from "@/data/youtube";
import { QUESTIONS } from "@/data/questions";
import { CITY_PAGES } from "@/data/areas";
import { DISTRICT_PAGES } from "@/data/districts";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/sexual-treatment-in-delhi", priority: 0.95, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/appointments", priority: 0.9, changeFrequency: "weekly" },
    { path: "/appointments/online", priority: 0.85, changeFrequency: "weekly" },
    { path: "/appointments/offline", priority: 0.85, changeFrequency: "weekly" },
    { path: "/treatments", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services/vip-consultation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/doctors", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faqs", priority: 0.8, changeFrequency: "weekly" },
    { path: "/resources", priority: 0.85, changeFrequency: "daily" },
    { path: "/vlog", priority: 0.85, changeFrequency: "weekly" },
    { path: "/testimonials", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.75, changeFrequency: "monthly" },
    { path: "/sexologist-near-me", priority: 0.95, changeFrequency: "weekly" },
    { path: "/sawal-jawab", priority: 0.85, changeFrequency: "weekly" },
    ...QUESTIONS.map((q) => ({ path: `/sawal-jawab/${q.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    ...CITY_PAGES.map((c) => ({ path: `/sexologist-in-${c.slug}`, priority: 0.85, changeFrequency: "monthly" as const })),
    { path: "/areas-we-serve", priority: 0.85, changeFrequency: "monthly" },
    ...DISTRICT_PAGES.map((d) => ({ path: `/sexologist-in-${d.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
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

  // Include all dynamic treatments (/treatments/[slug])
  const treatments = await getAllTreatments().catch(() => []);
  for (const t of treatments) {
    if (!t.slug) continue;
    entries.push({
      url: `${SITE_URL}/treatments/${t.slug}`,
      lastModified: t.updated_at ? new Date(t.updated_at) : now,
      changeFrequency: "weekly",
      priority: 0.85,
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

  // Video watch pages (/vlog/[slug]) with video sitemap data for Google Video search.
  // Next.js does not XML-escape video fields, so "&" etc. must be escaped here or the
  // whole sitemap becomes invalid XML ("Parsing error" in Search Console).
  const xml = (v: string) =>
    v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  for (const v of VIDEOS) {
    entries.push({
      url: `${SITE_URL}/vlog/${v.slug}`,
      lastModified: new Date(v.date),
      changeFrequency: "monthly",
      priority: 0.7,
      videos: [
        {
          title: xml(v.title),
          thumbnail_loc: ytThumb(v.id, "hq"),
          description: xml(v.summary),
          player_loc: `https://www.youtube.com/embed/${v.id}`,
          duration: v.seconds,
          publication_date: `${v.date}T00:00:00+05:30`,
        },
      ],
    });
  }

  return entries;
}
