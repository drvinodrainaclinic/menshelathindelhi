"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { sql, ensureTreatmentsTable, type TreatmentRow } from "@/lib/db";
import { TREATMENTS_CATALOG, getSeedTreatmentBySlug, type TreatmentSeed } from "@/data/treatments";
import { pingIndexNow } from "@/lib/seo";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type MergedTreatment = TreatmentSeed & {
  source: "db" | "seed";
  updated_at?: string;
};

/**
 * A DB row (admin edit) normally wins over the code catalog. But when the code has
 * newer in-depth content (seed.updated) than the DB row was last saved, the newer
 * content is used — so old template copies in the DB don't hide the rewritten pages.
 * Editing the page again in the admin makes the DB version win again.
 */
function seedIsNewer(slug: string, dbUpdatedAt?: string | Date | null): boolean {
  const seed = getSeedTreatmentBySlug(slug);
  if (!seed?.updated || !dbUpdatedAt) return false;
  return new Date(seed.updated + "T23:59:59+05:30").getTime() > new Date(dbUpdatedAt).getTime();
}

export async function getAllTreatments(): Promise<MergedTreatment[]> {
  const map = new Map<string, MergedTreatment>();
  for (const seed of TREATMENTS_CATALOG) {
    map.set(seed.slug, { ...seed, source: "seed" });
  }

  if (sql) {
    try {
      await ensureTreatmentsTable();
      const rows = (await sql`
        SELECT * FROM treatments WHERE published = TRUE ORDER BY title ASC
      `) as unknown as TreatmentRow[];
      for (const r of rows) {
        if (seedIsNewer(r.slug, r.updated_at)) continue;
        map.set(r.slug, {
          slug: r.slug,
          title: r.title,
          category: (r.category as TreatmentSeed["category"]) || "Sexual Wellness",
          meta_description: r.meta_description,
          hero_summary: r.hero_summary,
          highlights: Array.isArray(r.highlights) ? r.highlights : [],
          html: r.html,
          faqs: Array.isArray(r.faqs) ? r.faqs : [],
          source: "db",
          updated_at: r.updated_at,
        });
      }
    } catch {
      // fallback to seed catalog
    }
  }

  return Array.from(map.values());
}

export async function getTreatmentBySlug(slug: string): Promise<MergedTreatment | null> {
  if (sql) {
    try {
      await ensureTreatmentsTable();
      const rows = (await sql`
        SELECT * FROM treatments WHERE slug = ${slug} LIMIT 1
      `) as unknown as TreatmentRow[];
      if (rows.length > 0 && !seedIsNewer(rows[0].slug, rows[0].updated_at)) {
        const r = rows[0];
        return {
          slug: r.slug,
          title: r.title,
          category: (r.category as TreatmentSeed["category"]) || "Sexual Wellness",
          meta_description: r.meta_description,
          hero_summary: r.hero_summary,
          highlights: Array.isArray(r.highlights) ? r.highlights : [],
          html: r.html,
          faqs: Array.isArray(r.faqs) ? r.faqs : [],
          source: "db",
          updated_at: r.updated_at,
        };
      }
    } catch {
      // ignore
    }
  }

  const seed = getSeedTreatmentBySlug(slug);
  return seed ? { ...seed, source: "seed" } : null;
}

export async function upsertTreatmentAction(
  _prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  if (!(await isAdmin())) return { error: "Not authorized." };
  if (!sql) return { error: "Database is not configured (DATABASE_URL missing)." };

  await ensureTreatmentsTable();

  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugInput ? slugify(slugInput) : slugify(title);
  const category = String(formData.get("category") ?? "Sexual Wellness").trim();
  const metaDescription = String(formData.get("meta_description") ?? "").trim();
  const heroSummary = String(formData.get("hero_summary") ?? "").trim();
  const highlightsRaw = String(formData.get("highlights") ?? "").trim();
  const html = String(formData.get("html") ?? "").trim();
  const faqsRaw = String(formData.get("faqs") ?? "").trim();

  if (!title || !slug || !metaDescription || !heroSummary || !html) {
    return { error: "Title, slug, meta description, summary, and content HTML are required." };
  }

  const highlights = highlightsRaw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  let faqs: { q: string; a: string }[] = [];
  if (faqsRaw) {
    try {
      const parsed = JSON.parse(faqsRaw);
      if (Array.isArray(parsed)) faqs = parsed;
    } catch {
      // Allow "Q: ... | A: ..." line format as easy fallback
      faqs = faqsRaw
        .split("\n")
        .map((line) => {
          const [qPart, aPart] = line.split("|");
          if (!qPart || !aPart) return null;
          return { q: qPart.trim(), a: aPart.trim() };
        })
        .filter((x): x is { q: string; a: string } => Boolean(x));
    }
  }

  try {
    await sql`
      INSERT INTO treatments (slug, title, category, meta_description, hero_summary, highlights, html, faqs)
      VALUES (${slug}, ${title}, ${category}, ${metaDescription}, ${heroSummary}, ${highlights}, ${html}, ${JSON.stringify(faqs)}::jsonb)
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        category = EXCLUDED.category,
        meta_description = EXCLUDED.meta_description,
        hero_summary = EXCLUDED.hero_summary,
        highlights = EXCLUDED.highlights,
        html = EXCLUDED.html,
        faqs = EXCLUDED.faqs,
        updated_at = NOW()
    `;
  } catch (e) {
    console.error("upsertTreatmentAction error", e);
    return { error: "Could not save treatment page." };
  }

  revalidatePath("/treatments");
  revalidatePath(`/treatments/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/treatments");
  await pingIndexNow([`/treatments/${slug}`, "/treatments", "/sitemap.xml"]);

  redirect("/admin/treatments");
}

export async function deleteTreatmentAction(formData: FormData) {
  if (!(await isAdmin())) return;
  if (!sql) return;
  await ensureTreatmentsTable();
  const slug = String(formData.get("slug") ?? "").trim();
  if (slug) {
    await sql`DELETE FROM treatments WHERE slug = ${slug}`;
    revalidatePath("/treatments");
    revalidatePath(`/treatments/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/treatments");
  }
}
