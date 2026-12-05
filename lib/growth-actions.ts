"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { sql, ensureProgrammaticPagesTable, type ProgrammaticPageRow } from "@/lib/db";
import { askClaude } from "@/lib/claude";
import { pingIndexNow, SITE_URL } from "@/lib/seo";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type ClaudeGenerateState = {
  ok?: boolean;
  usedClaude?: boolean;
  notice?: string;
  mode?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  tags?: string;
  html?: string;
  copyText?: string;
} | null;

export async function generateWithClaudeAction(
  _prevState: ClaudeGenerateState,
  formData: FormData
): Promise<ClaudeGenerateState> {
  if (!(await isAdmin())) {
    return { ok: false, notice: "Not authorized." };
  }

  const mode = String(formData.get("mode") ?? "content").trim();
  const topic = String(formData.get("topic") ?? "").trim();
  const keyword = String(formData.get("keyword") ?? "").trim() || topic;
  const platform = String(formData.get("platform") ?? "Reddit").trim();
  const treatmentHref = String(formData.get("treatmentHref") ?? "/treatments/prep-pep").trim();

  if (!topic) {
    return { ok: false, notice: "Please enter a topic or query first." };
  }

  if (mode === "content") {
    const sys = `You are a senior medical SEO, AEO, and GEO strategist for Dr. Vinod Raina Clinic in Saket, New Delhi (${SITE_URL}). Write accurate, stigma-free, evidence-based men's health & HIV/STI educational content. Return ONLY valid JSON with keys: title, slug, excerpt (140-155 chars), tags (comma-separated), html (clean HTML using <h2>, <h3>, <p>, <ul>, <li>, with a 40-60 word Direct Answer right under the first <h2>, a FAQ section, internal links to ${treatmentHref} and /appointments, and a "Medically reviewed by Dr. Vinod Raina" note).`;
    const usr = `Topic: ${topic}\nPrimary Keyword: ${keyword}\nTarget City: New Delhi / Delhi NCR`;

    const res = await askClaude(sys, usr, 2000);
    if (res.usedClaude && res.text) {
      try {
        const cleaned = res.text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        const parsed = JSON.parse(cleaned) as Record<string, string>;
        return {
          ok: true,
          usedClaude: true,
          mode,
          title: parsed.title || topic,
          slug: parsed.slug || slugify(topic),
          excerpt: parsed.excerpt || `${topic} — confidential care in Saket, New Delhi.`,
          tags: parsed.tags || `${keyword}, Delhi, Dr. Vinod Raina Clinic`,
          html: parsed.html || `<p>${res.text}</p>`,
          notice: "Generated with Claude AI.",
        };
      } catch {
        // If Claude returned non-JSON text, wrap cleanly
        return {
          ok: true,
          usedClaude: true,
          mode,
          title: topic,
          slug: slugify(topic),
          excerpt: `Confidential guide on ${keyword} at Dr. Vinod Raina Clinic, Saket, New Delhi.`,
          tags: `${keyword}, New Delhi, Men's Health`,
          html: res.text,
          notice: "Generated with Claude AI.",
        };
      }
    }

    // Structured fallback
    return {
      ok: true,
      usedClaude: false,
      mode,
      title: topic,
      slug: slugify(topic),
      excerpt: `Evidence-based guide on ${keyword} at Dr. Vinod Raina Clinic, Saket, New Delhi. Confidential evaluation & treatment.`,
      tags: `${keyword}, Delhi NCR, Dr. Vinod Raina Clinic`,
      notice: res.error,
      html: `<h2>What Should You Know About ${topic}?</h2>
<p><strong>Direct Answer:</strong> For patients looking for ${keyword} in New Delhi, early clinical evaluation ensures accurate diagnosis, confidential care, and guideline-aligned treatment. Dr. Vinod Raina Clinic in Saket (near Malviya Nagar Metro Station) offers both in-clinic and private online consultations.</p>
<h3>Key Signs &amp; When to Consult a Doctor</h3>
<ul>
  <li>If you need urgent PEP within 72 hours of a potential HIV exposure.</li>
  <li>If you want confidential STI/STD screening without judgement.</li>
  <li>If symptoms persist or affect your confidence and daily wellbeing.</li>
</ul>
<h3>Frequently Asked Questions</h3>
<h4>Is consultation at Dr. Vinod Raina Clinic private?</h4>
<p>Yes. All appointments and lab discussions follow strict medical confidentiality.</p>
<h4>How can I book?</h4>
<p>Explore <a href="${treatmentHref}">treatment details</a> or <a href="/appointments">book an appointment online</a>.</p>
<p><em>Medically reviewed by Dr. Vinod Raina · Saket, New Delhi.</em></p>`,
    };
  }

  if (mode === "onpage") {
    const sys = `You are a conversion-focused medical SEO copywriter for Dr. Vinod Raina Clinic (${SITE_URL}). Write high-converting, empathetic, non-judgemental landing page copy optimized for Google & AI Overviews.`;
    const usr = `Write on-page SEO copy for: ${topic} (Keyword: ${keyword}). Include: 1) SEO Title (<=60 chars), 2) Meta Description (<=155 chars), 3) H1 Headline, 4) Hero Subheadline, 5) 3 Trust/Conversion Bullets, 6) Primary CTA.`;
    const res = await askClaude(sys, usr, 1000);
    if (res.usedClaude && res.text) {
      return {
        ok: true,
        usedClaude: true,
        mode,
        copyText: res.text,
        notice: "Generated with Claude AI.",
      };
    }

    return {
      ok: true,
      usedClaude: false,
      mode,
      notice: res.error,
      copyText: `SEO Title: ${topic} | Dr. Vinod Raina Clinic Delhi
Meta Description: Confidential ${keyword} in Saket, New Delhi. Evidence-based care by Dr. Vinod Raina. Book online or in-clinic today.

H1: Confidential ${topic} in New Delhi
Hero Subheadline: Stigma-free, guideline-aligned evaluation and personalized care near Malviya Nagar Metro Station, Saket — or privately online.

Trust Bullets:
- 100% private intake & discreet consultations
- Evidence-based protocols (ART, PEP within 72h, PrEP, STI & sexual wellness)
- Same-day slots available in-clinic & via video/phone

Primary CTA: Book Confidential Appointment → /appointments`,
    };
  }

  // mode === "community"
  const sys = `You are writing an educational, empathetic, non-spammy ${platform} post/answer from a Delhi men's health perspective. Never sound like an ad. Give genuinely helpful medical guidance (aligning with WHO/NACO/CDC timelines) and only mention Dr. Vinod Raina Clinic (${SITE_URL}) naturally as one local reference in Saket, South Delhi if appropriate.`;
  const usr = `Platform: ${platform}\nQuestion/Topic: ${topic}\nTarget context: New Delhi / India`;
  const res = await askClaude(sys, usr, 1100);
  if (res.usedClaude && res.text) {
    return {
      ok: true,
      usedClaude: true,
      mode,
      copyText: res.text,
      notice: `Generated ${platform} draft with Claude AI.`,
    };
  }

  return {
    ok: true,
    usedClaude: false,
    mode,
    notice: res.error,
    copyText: `[${platform} Draft — ${topic}]

If you are dealing with ${keyword} in Delhi, here are the most important evidence-based points to keep in mind:

1. Don't delay clinical evaluation — especially for time-sensitive care like PEP (which is most effective when started within 72 hours) or persistent symptoms.
2. Stick to qualified doctors and accredited labs rather than unverified online remedies.
3. Confidentiality is standard at reputable clinics: you can ask for private intake or an online consultation first before visiting in person.

For further reading on ${keyword}, you can check evidence-based patient guides at ${SITE_URL}${treatmentHref}.`,
  };
}

export async function getProgrammaticPages(): Promise<ProgrammaticPageRow[]> {
  if (!sql) return [];
  await ensureProgrammaticPagesTable();
  try {
    const rows = (await sql`
      SELECT * FROM programmatic_pages ORDER BY created_at DESC
    `) as unknown as ProgrammaticPageRow[];
    return rows;
  } catch {
    return [];
  }
}

export async function getProgrammaticPageBySlug(
  slug: string
): Promise<ProgrammaticPageRow | null> {
  if (!sql) return null;
  await ensureProgrammaticPagesTable();
  try {
    const rows = (await sql`
      SELECT * FROM programmatic_pages WHERE slug = ${slug} LIMIT 1
    `) as unknown as ProgrammaticPageRow[];
    return rows.length ? rows[0] : null;
  } catch {
    return null;
  }
}

export type BulkProgrammaticState = {
  ok?: boolean;
  created?: number;
  skipped?: number;
  error?: string;
} | null;

export async function createProgrammaticPagesBulkAction(
  _prevState: BulkProgrammaticState,
  formData: FormData
): Promise<BulkProgrammaticState> {
  if (!(await isAdmin())) return { error: "Not authorized." };
  if (!sql) return { error: "Database is not configured (DATABASE_URL missing)." };

  await ensureProgrammaticPagesTable();

  const services = formData.getAll("services").map((s) => String(s).trim()).filter(Boolean);
  const locations = formData.getAll("locations").map((l) => String(l).trim()).filter(Boolean);

  if (!services.length || !locations.length) {
    return { error: "Select at least 1 service and 1 Delhi NCR location." };
  }

  let created = 0;
  let skipped = 0;
  const createdPaths: string[] = [];

  for (const service of services) {
    for (const location of locations) {
      const title = `${service} in ${location}, Delhi | Dr. Vinod Raina Clinic`;
      const keyword = `${service} in ${location}`;
      const slug = slugify(`${service}-in-${location}`);
      const metaDescription = `Confidential ${service.toLowerCase()} near ${location}, Delhi. Private evaluation, accurate testing & evidence-based care by Dr. Vinod Raina.`;
      const heroCopy = `Looking for confidential ${service.toLowerCase()} near ${location}? Visit Dr. Vinod Raina Clinic in Saket (near Malviya Nagar Metro Station) or book a private online consultation.`;
      const faqs = [
        {
          q: `Where can I get ${service.toLowerCase()} near ${location}, Delhi?`,
          a: `Dr. Vinod Raina Clinic in Saket (near Malviya Nagar Metro Station, New Delhi) serves patients from ${location} and across Delhi NCR with both in-clinic and private online consultations.`,
        },
        {
          q: `Is ${service.toLowerCase()} confidential for patients from ${location}?`,
          a: `Yes. All consultations, lab guidance, and follow-ups are strictly confidential and stigma-free.`,
        },
        {
          q: `Can I book a same-day appointment from ${location}?`,
          a: `Yes, same-day in-clinic and video/phone slots are available via our online booking page.`,
        },
      ];
      const html = `<h2>${service} for Patients in ${location}, Delhi</h2>
<p><strong>Quick Answer:</strong> Patients in <strong>${location}</strong> can access confidential, guideline-aligned <strong>${service}</strong> at Dr. Vinod Raina Clinic in Saket, New Delhi — easily reachable via Delhi Metro (Malviya Nagar Metro Station) or through private online consultation.</p>
<h3>Why Patients From ${location} Choose Our Clinic</h3>
<ul>
  <li><strong>Strict Privacy:</strong> Discreet intake and confidential medical records.</li>
  <li><strong>Evidence-Based Care:</strong> Protocols aligned with international clinical guidelines.</li>
  <li><strong>Convenient Access:</strong> Flexible Mon–Sat (10 AM–7 PM) &amp; Sun (12 PM–3 PM) hours, plus online video/phone visits.</li>
</ul>
<h3>Next Steps</h3>
<p>Review our <a href="/sexual-treatment-in-delhi">complete Delhi treatment hub</a> or <a href="/appointments">book your confidential appointment</a> today.</p>`;

      try {
        await sql`
          INSERT INTO programmatic_pages (slug, title, meta_description, service, location, keyword, hero_copy, html, faqs)
          VALUES (${slug}, ${title}, ${metaDescription}, ${service}, ${location}, ${keyword}, ${heroCopy}, ${html}, ${JSON.stringify(faqs)}::jsonb)
        `;
        created++;
        createdPaths.push(`/care/${slug}`);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "";
        if (msg.includes("duplicate") || msg.includes("unique")) {
          skipped++;
        }
      }
    }
  }

  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/seo");
  if (createdPaths.length) {
    await pingIndexNow([...createdPaths, "/sitemap.xml"]);
  }

  return { ok: true, created, skipped };
}

export async function deleteProgrammaticPageAction(formData: FormData) {
  if (!(await isAdmin())) return;
  if (!sql) return;
  await ensureProgrammaticPagesTable();
  const slug = String(formData.get("slug") ?? "").trim();
  if (slug) {
    await sql`DELETE FROM programmatic_pages WHERE slug = ${slug}`;
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/seo");
  }
}
