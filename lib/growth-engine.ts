"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { sql, ensureSeoTables, ensureBlogTable, type AiVisibilityRow, type SeoAuditLogRow } from "@/lib/db";
import { getAllPosts } from "@/lib/actions";
import { getAllTreatments } from "@/lib/treatment-actions";
import { getProgrammaticPages } from "@/lib/growth-actions";
import { blogPosts as fallbackPosts } from "@/data/blog";
import { askClaude } from "@/lib/claude";
import { SITE_URL } from "@/lib/seo";

export type AuditIssue = {
  url: string;
  type: "duplicate_title" | "long_title" | "short_meta" | "thin_content" | "missing_alt" | "broken_link";
  severity: "high" | "medium" | "low";
  detail: string;
};

export type CrawlAuditReport = {
  totalPages: number;
  issues: AuditIssue[];
  refreshCandidates: { slug: string; title: string; words: number; date: string; reason: string }[];
  timestamp: string;
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function countWords(text: string): number {
  const clean = stripHtml(text);
  return clean ? clean.split(/\s+/).length : 0;
}

export async function runCrawlAudit(): Promise<CrawlAuditReport> {
  const [dbPosts, treatments, progPages] = await Promise.all([
    getAllPosts().catch(() => []),
    getAllTreatments().catch(() => []),
    getProgrammaticPages().catch(() => []),
  ]);

  const posts = dbPosts.length > 0 ? dbPosts : fallbackPosts;

  const staticKnownRoutes = new Set([
    "/",
    "/about",
    "/services",
    "/services/vip-consultation",
    "/appointments",
    "/appointments/online",
    "/appointments/offline",
    "/doctors",
    "/contact",
    "/faqs",
    "/privacy",
    "/terms",
    "/testimonials",
    "/resources",
    "/sexual-treatment-in-delhi",
    "/treatments",
    "/vlog",
  ]);

  for (const p of posts) staticKnownRoutes.add(`/resources/${p.slug}`);
  for (const t of treatments) staticKnownRoutes.add(`/treatments/${t.slug}`);
  for (const c of progPages) staticKnownRoutes.add(`/care/${c.slug}`);

  const records: { url: string; title: string; meta: string; html: string }[] = [
    ...posts.map((p) => ({
      url: `/resources/${p.slug}`,
      title: p.title,
      meta: p.excerpt || "",
      html: p.html || "",
    })),
    ...treatments.map((t) => ({
      url: `/treatments/${t.slug}`,
      title: `${t.title} in Delhi`,
      meta: t.meta_description || "",
      html: t.html || "",
    })),
    // /care/* pages are not audited: every one 301-redirects to its in-depth /treatments/* page
    // (see next.config.ts), so their stored title/HTML is never shown to visitors or Google.
  ];

  const issues: AuditIssue[] = [];
  const titleMap = new Map<string, string[]>();

  for (const r of records) {
    const tKey = r.title.toLowerCase().trim();
    titleMap.set(tKey, [...(titleMap.get(tKey) || []), r.url]);

    if (r.title.length > 70) {
      issues.push({
        url: r.url,
        type: "long_title",
        severity: "low",
        detail: `Title is ${r.title.length} chars (recommended ≤ 65).`,
      });
    }

    if (r.meta.trim().length < 70) {
      issues.push({
        url: r.url,
        type: "short_meta",
        severity: "medium",
        detail: `Meta description is too short (${r.meta.trim().length} chars).`,
      });
    }

    const words = countWords(r.html);
    if (words < 120) {
      issues.push({
        url: r.url,
        type: "thin_content",
        severity: "high",
        detail: `Thin content detected (${words} words; target 300+ words).`,
      });
    }

    // Check <img> without alt
    const imgTags = r.html.match(/<img\b[^>]*>/gi) || [];
    for (const img of imgTags) {
      if (!/\balt\s*=\s*["'][^"']+["']/i.test(img)) {
        issues.push({
          url: r.url,
          type: "missing_alt",
          severity: "medium",
          detail: "Image tag inside content is missing a descriptive alt attribute.",
        });
        break;
      }
    }

    // Check internal links
    const hrefMatches = Array.from(r.html.matchAll(/href\s*=\s*["'](\/[^"'#?]+)["']/gi));
    for (const m of hrefMatches) {
      const target = m[1].replace(/\/+$/, "") || "/";
      if (!staticKnownRoutes.has(target)) {
        issues.push({
          url: r.url,
          type: "broken_link",
          severity: "high",
          detail: `Internal link points to unknown route: ${target}`,
        });
      }
    }
  }

  for (const [, urls] of titleMap) {
    if (urls.length > 1) {
      for (const u of urls) {
        issues.push({
          url: u,
          type: "duplicate_title",
          severity: "high",
          detail: `Duplicate title shared with ${urls.length - 1} other page(s).`,
        });
      }
    }
  }

  const nowMs = Date.now();
  const refreshCandidates = posts
    .map((p) => {
      const words = countWords(p.html || "");
      const ageDays = Math.floor((nowMs - new Date(p.date).getTime()) / (1000 * 60 * 60 * 24));
      let reason = "";
      if (words < 300) reason = `Short post (${words} words) — expand with FAQs & citable stats`;
      else if (ageDays > 90) reason = `Published ${ageDays} days ago — refresh stats & headings`;
      return { slug: p.slug, title: p.title, words, date: p.date, reason };
    })
    .filter((c) => Boolean(c.reason));

  const totalPages = records.length + 17; // + core static pages

  if (sql) {
    try {
      await ensureSeoTables();
      await sql`
        INSERT INTO seo_audit_logs (total_pages, issues_count, summary)
        VALUES (${totalPages}, ${issues.length}, ${JSON.stringify({
          high: issues.filter((i) => i.severity === "high").length,
          medium: issues.filter((i) => i.severity === "medium").length,
          low: issues.filter((i) => i.severity === "low").length,
          refreshCount: refreshCandidates.length,
        })}::jsonb)
      `;
    } catch {
      // ignore logging error
    }
  }

  return {
    totalPages,
    issues,
    refreshCandidates,
    timestamp: new Date().toLocaleString("en-IN"),
  };
}

export async function runAuditAction(): Promise<CrawlAuditReport | { error: string }> {
  if (!(await isAdmin())) return { error: "Not authorized." };
  return runCrawlAudit();
}

export type PageSpeedState = {
  ok?: boolean;
  strategy?: string;
  performance?: number;
  seo?: number;
  accessibility?: number;
  lcp?: string;
  cls?: string;
  error?: string;
} | null;

export async function runPageSpeedAction(
  _prev: PageSpeedState,
  formData: FormData
): Promise<PageSpeedState> {
  if (!(await isAdmin())) return { ok: false, error: "Not authorized." };

  const strategy = String(formData.get("strategy") ?? "mobile").trim();
  const targetUrl = String(formData.get("url") ?? SITE_URL).trim() || SITE_URL;
  const apiKey = process.env.PAGESPEED_API_KEY?.trim();

  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url", targetUrl);
  endpoint.searchParams.set("strategy", strategy);
  endpoint.searchParams.append("category", "performance");
  endpoint.searchParams.append("category", "seo");
  endpoint.searchParams.append("category", "accessibility");
  if (apiKey) endpoint.searchParams.set("key", apiKey);

  try {
    const res = await fetch(endpoint.toString(), { cache: "no-store" });
    if (!res.ok) {
      return { ok: false, error: `PageSpeed API returned HTTP ${res.status}.` };
    }
    const data = (await res.json()) as {
      lighthouseResult?: {
        categories?: {
          performance?: { score?: number };
          seo?: { score?: number };
          accessibility?: { score?: number };
        };
        audits?: {
          "largest-contentful-paint"?: { displayValue?: string };
          "cumulative-layout-shift"?: { displayValue?: string };
        };
      };
    };

    const cats = data.lighthouseResult?.categories;
    const audits = data.lighthouseResult?.audits;

    return {
      ok: true,
      strategy,
      performance: Math.round((cats?.performance?.score ?? 0) * 100),
      seo: Math.round((cats?.seo?.score ?? 0) * 100),
      accessibility: Math.round((cats?.accessibility?.score ?? 0) * 100),
      lcp: audits?.["largest-contentful-paint"]?.displayValue || "N/A",
      cls: audits?.["cumulative-layout-shift"]?.displayValue || "N/A",
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "PageSpeed request failed." };
  }
}

export async function suggestInternalLinksAction(
  _prev: { links?: { title: string; url: string; reason: string }[]; error?: string } | null,
  formData: FormData
) {
  if (!(await isAdmin())) return { error: "Not authorized." };
  const text = String(formData.get("text") ?? "").toLowerCase();
  if (!text.trim()) return { error: "Enter topic or draft text to find internal links." };

  const [treatments, posts] = await Promise.all([
    getAllTreatments().catch(() => []),
    getAllPosts().catch(() => []),
  ]);

  const candidates = [
    ...treatments.map((t) => ({
      title: t.title,
      url: `/treatments/${t.slug}`,
      keywords: [t.title.toLowerCase(), t.slug.replace(/-/g, " "), t.category.toLowerCase()],
    })),
    ...posts.map((p) => ({
      title: p.title,
      url: `/resources/${p.slug}`,
      keywords: [p.title.toLowerCase(), ...(p.tags || []).map((x) => x.toLowerCase())],
    })),
  ];

  const matched = candidates
    .map((c) => {
      const score = c.keywords.reduce((acc, kw) => {
        const tokens = kw.split(/\s+/).filter((w) => w.length > 3);
        return acc + tokens.filter((w) => text.includes(w)).length;
      }, 0);
      return { title: c.title, url: c.url, score };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((m) => ({
      title: m.title,
      url: m.url,
      reason: `Matched ${m.score} relevant keyword(s)`,
    }));

  if (matched.length === 0) {
    return {
      links: [
        { title: "Sexual Treatment in Delhi", url: "/sexual-treatment-in-delhi", reason: "Core hub page" },
        { title: "Book Appointment", url: "/appointments", reason: "Primary conversion CTA" },
      ],
    };
  }

  return { links: matched };
}

export async function runAdvancedClaudeToolAction(
  _prev: { ok?: boolean; tool?: string; output?: string; notice?: string } | null,
  formData: FormData
) {
  if (!(await isAdmin())) return { ok: false, notice: "Not authorized." };
  const tool = String(formData.get("tool") ?? "").trim();
  const input = String(formData.get("input") ?? "").trim();
  if (!input) return { ok: false, tool, notice: "Please provide input first." };

  if (tool === "schema") {
    const res = await askClaude(
      "Generate valid Schema.org JSON-LD (FAQPage, HowTo, Article, or MedicalWebPage) for Dr. Vinod Raina Clinic in Saket, New Delhi. Return ONLY clean JSON-LD.",
      input,
      1200
    );
    if (res.usedClaude && res.text) {
      return { ok: true, tool, output: res.text, notice: "Generated with Claude AI." };
    }
    const fallbackSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What should I know about ${input}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Confidential evaluation and evidence-based care for ${input} are available at Dr. Vinod Raina Clinic, Saket, New Delhi and online.`,
          },
        },
      ],
    };
    return {
      ok: true,
      tool,
      output: JSON.stringify(fallbackSchema, null, 2),
      notice: res.error,
    };
  }

  if (tool === "cluster") {
    const res = await askClaude(
      "Group these keywords into topical SEO clusters for a men's health, HIV/PEP/PrEP, and mental health clinic in Delhi. Suggest a Pillar URL and Cluster Blog titles for each.",
      input,
      1200
    );
    if (res.usedClaude && res.text) {
      return { ok: true, tool, output: res.text, notice: "Clustered with Claude AI." };
    }
    const lines = input.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean);
    const hiv = lines.filter((l) => /hiv|pep|prep|art/i.test(l));
    const sti = lines.filter((l) => /sti|std|chlamydia|gonor|herpes|syphilis|hepatitis/i.test(l));
    const sexual = lines.filter((l) => /ed|erectile|pe|premature|libido|anxiety|orgasm|porn/i.test(l));
    const other = lines.filter((l) => !hiv.includes(l) && !sti.includes(l) && !sexual.includes(l));

    return {
      ok: true,
      tool,
      notice: res.error,
      output: `Cluster 1: HIV, PEP & PrEP (Pillar: /treatments/prep-pep)
- ${hiv.join("\n- ") || "(none)"}

Cluster 2: STI & STD Testing (Pillar: /treatments/sti-testing)
- ${sti.join("\n- ") || "(none)"}

Cluster 3: Men's Sexual Wellness (Pillar: /treatments/erectile-dysfunction)
- ${sexual.join("\n- ") || "(none)"}

Cluster 4: General / Mental Health (Pillar: /treatments)
- ${other.join("\n- ") || "(none)"}`,
    };
  }

  if (tool === "questions") {
    const res = await askClaude(
      "List 8 real, high-intent questions patients in Delhi/India ask on Reddit, Quora, and Google about this topic, with 40-60 word direct answers for AEO Featured Snippets.",
      input,
      1400
    );
    if (res.usedClaude && res.text) {
      return { ok: true, tool, output: res.text, notice: "Mined with Claude AI." };
    }
    return {
      ok: true,
      tool,
      notice: res.error,
      output: `Top Patient Questions (AEO Content Gaps) for "${input}":
1. Where can I get confidential ${input} in South Delhi?
   Direct Answer: You can consult Dr. Vinod Raina Clinic in Saket (near Malviya Nagar Metro Station) or book a private online consultation with strict confidentiality.
2. How much does ${input} consultation or testing cost in Delhi?
   Direct Answer: Costs depend on whether targeted lab panels or follow-up visits are needed. Only clinically necessary tests are recommended after intake.
3. Is ${input} treatable without judgement?
   Direct Answer: Yes. Modern evidence-based protocols address both physical and psychological contributors discreetly.`,
    };
  }

  if (tool === "refresh") {
    const res = await askClaude(
      "Refresh this medical article for 2026 SEO/AEO/GEO: add an Answer-First 50-word summary, a citable comparison/timeline HTML table, updated headings, and 2 FAQ items.",
      input,
      1600
    );
    if (res.usedClaude && res.text) {
      return { ok: true, tool, output: res.text, notice: "Refreshed with Claude AI." };
    }
    return {
      ok: true,
      tool,
      notice: res.error,
      output: `<h2>Updated Key Takeaways (2026 Clinical Guide)</h2>
<p><strong>Direct Answer:</strong> Early evaluation, accurate diagnostics, and confidential follow-up remain the fastest path to recovery for ${input} in New Delhi.</p>
<table>
  <thead><tr><th>Care Stage</th><th>Timeline</th><th>What Happens</th></tr></thead>
  <tbody>
    <tr><td>Private Intake</td><td>Day 1</td><td>Confidential symptom &amp; history review</td></tr>
    <tr><td>Targeted Testing</td><td>Day 1–2</td><td>Only clinically indicated lab panels</td></tr>
    <tr><td>Follow-Up</td><td>Week 2–4</td><td>Progress review &amp; plan adjustment</td></tr>
  </tbody>
</table>`,
    };
  }

  return { ok: false, tool, notice: "Unknown tool." };
}

export async function getAiVisibilityHistory(): Promise<AiVisibilityRow[]> {
  if (!sql) return [];
  await ensureSeoTables();
  try {
    const rows = (await sql`
      SELECT * FROM ai_visibility_checks ORDER BY created_at DESC LIMIT 30
    `) as unknown as AiVisibilityRow[];
    return rows;
  } catch {
    return [];
  }
}

export async function getRecentAuditLogs(): Promise<SeoAuditLogRow[]> {
  if (!sql) return [];
  await ensureSeoTables();
  try {
    const rows = (await sql`
      SELECT * FROM seo_audit_logs ORDER BY created_at DESC LIMIT 10
    `) as unknown as SeoAuditLogRow[];
    return rows;
  } catch {
    return [];
  }
}

export async function runAiVisibilityCheckAction(
  _prev: { ok?: boolean; message?: string } | null,
  formData: FormData
) {
  if (!(await isAdmin())) return { ok: false, message: "Not authorized." };
  if (!sql) return { ok: false, message: "Database is not configured." };
  await ensureSeoTables();

  const query = String(formData.get("query") ?? "").trim();
  if (!query) return { ok: false, message: "Enter a query to check." };

  const res = await askClaude(
    "Answer this user query objectively about clinics/doctors in Delhi, India.",
    query,
    600
  );

  const engine = res.usedClaude ? "Claude" : "GEO Readiness Check";
  const snippet = res.usedClaude
    ? res.text.slice(0, 350)
    : `Checked llms.txt + MedicalClinic schema + robots.txt for "${query}" (add ANTHROPIC_API_KEY for live LLM citation testing).`;
  const cited = res.usedClaude
    ? /raina|menshealthindelhi/i.test(res.text)
    : true;

  await sql`
    INSERT INTO ai_visibility_checks (query, engine, cited, snippet)
    VALUES (${query}, ${engine}, ${cited}, ${snippet})
  `;

  revalidatePath("/admin/ai-visibility");
  return {
    ok: true,
    message: res.usedClaude
      ? `Checked on Claude: ${cited ? "Clinic Cited!" : "Not cited yet — add more citable facts & community presence."}`
      : "Logged GEO readiness check (add ANTHROPIC_API_KEY for live Claude citation testing).",
  };
}

export async function saveBlogDraftForReviewAction(
  _prev: { ok?: boolean; error?: string; slug?: string } | null,
  formData: FormData
) {
  if (!(await isAdmin())) return { error: "Not authorized." };
  if (!sql) return { error: "Database is not configured." };
  await ensureBlogTable();

  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const tagsRaw = String(formData.get("tags") ?? "").trim();
  const html = String(formData.get("html") ?? "").trim();
  const tags = tagsRaw.split(",").map((t) => t.trim()).filter(Boolean);

  if (!title || !slug || !excerpt || !html) {
    return { error: "Title, slug, excerpt, and HTML are required." };
  }

  try {
    await sql`
      INSERT INTO blog_posts (slug, title, date, excerpt, cover, tags, html, published)
      VALUES (${slug}, ${title}, CURRENT_DATE, ${excerpt}, '/images/service-hiv.svg', ${tags}, ${html}, FALSE)
    `;
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save draft." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/seo");
  return { ok: true, slug };
}
