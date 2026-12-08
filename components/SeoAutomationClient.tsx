"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { triggerIndexNowAction, publishGeneratedSeoPostAction } from "@/lib/actions";
import {
  generateWithClaudeAction,
  createProgrammaticPagesBulkAction,
  deleteProgrammaticPageAction,
} from "@/lib/growth-actions";
import {
  suggestInternalLinksAction,
  saveBlogDraftForReviewAction,
} from "@/lib/growth-engine";
import type { ProgrammaticPageRow } from "@/lib/db";

type TabId =
  | "content"
  | "appointment"
  | "onpage"
  | "programmatic"
  | "technical"
  | "shopping"
  | "community"
  | "analytics";

const TABS: { id: TabId; num: string; label: string }[] = [
  { id: "content", num: "01", label: "Content" },
  { id: "appointment", num: "02", label: "Appointment" },
  { id: "onpage", num: "03", label: "On-Page Copy" },
  { id: "programmatic", num: "04", label: "Programmatic" },
  { id: "technical", num: "05", label: "Technical" },
  { id: "shopping", num: "06", label: "Shopping Feed" },
  { id: "community", num: "07", label: "Community" },
  { id: "analytics", num: "08", label: "Analytics" },
];

const SERVICES_LIST = [
  "PEP within 72 Hours",
  "PrEP Prevention",
  "Confidential STI Testing",
  "HIV Treatment & ART",
  "Erectile Dysfunction Treatment",
  "Premature Ejaculation Treatment",
];

const DELHI_LOCATIONS = [
  "Saket",
  "South Delhi",
  "Malviya Nagar",
  "Hauz Khas",
  "Greater Kailash",
  "Gurugram",
  "Noida",
  "Dwarka",
  "Rohini",
];

type Props = {
  siteUrl: string;
  claudeConfigured: boolean;
  indexNowConfigured: boolean;
  stats: {
    totalPosts: number;
    programmaticCount: number;
    totalAppointments: number;
    confirmedAppointments: number;
    newAppointments: number;
    topServices: { service: string; count: number }[];
  };
  programmaticPages: ProgrammaticPageRow[];
};

export default function SeoAutomationClient({
  siteUrl,
  claudeConfigured,
  indexNowConfigured,
  stats,
  programmaticPages,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("content");

  const [indexState, indexAction, indexPending] = useActionState(triggerIndexNowAction, null);
  const [pubState, pubAction, pubPending] = useActionState(publishGeneratedSeoPostAction, null);
  const [claudeState, claudeAction, claudePending] = useActionState(generateWithClaudeAction, null);
  const [bulkState, bulkAction, bulkPending] = useActionState(createProgrammaticPagesBulkAction, null);
  const [linkState, linkAction, linkPending] = useActionState(suggestInternalLinksAction, null);
  const [draftState, draftAction, draftPending] = useActionState(saveBlogDraftForReviewAction, null);

  // 01 Content state
  const [contentTopic, setContentTopic] = useState("Emergency PEP Treatment Within 72 Hours in Delhi");
  const [contentKeyword, setContentKeyword] = useState("PEP treatment in Delhi");
  const [treatmentHref, setTreatmentHref] = useState("/treatments/prep-pep");
  const [title, setTitle] = useState("Emergency PEP Treatment Within 72 Hours in Delhi");
  const [slug, setSlug] = useState("emergency-pep-treatment-within-72-hours-in-delhi");
  const [excerpt, setExcerpt] = useState(
    "Confidential PEP within 72 hours at Dr. Vinod Raina Clinic, Saket, New Delhi. Fast assessment, baseline testing, and 28-day regimen."
  );
  const [tags, setTags] = useState("PEP in Delhi, HIV prevention, 72 hours PEP, Dr. Vinod Raina Clinic");
  const [html, setHtml] = useState(
    `<h2>What Should You Know About PEP Within 72 Hours in Delhi?</h2>
<p><strong>Direct Answer:</strong> Post-Exposure Prophylaxis (PEP) is an emergency 28-day antiretroviral course that must start within 72 hours of a potential HIV exposure. At Dr. Vinod Raina Clinic in Saket, New Delhi, confidential same-day evaluation is available in-clinic and online.</p>
<h3>How to Start PEP Quickly</h3>
<ul>
  <li>Contact the clinic immediately — every hour counts.</li>
  <li>Complete rapid baseline screening.</li>
  <li>Start the prescribed 28-day regimen with follow-up testing.</li>
</ul>
<p>Explore <a href="/treatments/prep-pep">PrEP &amp; PEP Care</a> or <a href="/appointments">book an urgent appointment</a>.</p>`
  );

  // 03 On-page & 07 Community state
  const [onpageTopic, setOnpageTopic] = useState("Confidential STI & STD Testing in South Delhi");
  const [onpageKeyword, setOnpageKeyword] = useState("confidential STI testing in Delhi");
  const [communityTopic, setCommunityTopic] = useState(
    "Where can someone get confidential PEP within 72 hours in South Delhi?"
  );
  const [communityPlatform, setCommunityPlatform] = useState("Reddit");

  // 08 Analytics revenue estimator
  const [avgFee, setAvgFee] = useState(1500);

  useEffect(() => {
    if (claudeState?.ok && claudeState.mode === "content") {
      if (claudeState.title) setTitle(claudeState.title);
      if (claudeState.slug) setSlug(claudeState.slug);
      if (claudeState.excerpt) setExcerpt(claudeState.excerpt);
      if (claudeState.tags) setTags(claudeState.tags);
      if (claudeState.html) setHtml(claudeState.html);
    }
  }, [claudeState]);

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-black/10 dark:border-white/10 pb-3">
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                active
                  ? "bg-[var(--brand)] text-white shadow-sm"
                  : "bg-[var(--muted)]/60 hover:bg-[var(--muted)] text-foreground"
              }`}
            >
              <span className="text-xs opacity-75">{t.num}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 01 CONTENT */}
      {activeTab === "content" && (
        <div className="space-y-6">
          <div className="card space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">01 · Claude AI Content Generator (Guides, Comparisons &amp; Answers)</h3>
                <p className="text-sm text-foreground/70">
                  {claudeConfigured
                    ? "Connected to Claude AI — generates full SEO/AEO/GEO articles with direct answers, FAQs & internal links."
                    : "Using built-in medical SEO templates (add ANTHROPIC_API_KEY in .env / Vercel for live Claude AI generation)."}
                </p>
              </div>
              <span className={`badge ${claudeConfigured ? "!bg-emerald-500/15 !text-emerald-700 dark:!text-emerald-300" : ""}`}>
                {claudeConfigured ? "Claude AI Active" : "Template Mode"}
              </span>
            </div>

            <form action={claudeAction} className="grid gap-3 sm:grid-cols-4 items-end">
              <input type="hidden" name="mode" value="content" />
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground/70 mb-1">Article Topic / Query</label>
                <input
                  type="text"
                  name="topic"
                  value={contentTopic}
                  onChange={(e) => setContentTopic(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">Target Keyword</label>
                <input
                  type="text"
                  name="keyword"
                  value={contentKeyword}
                  onChange={(e) => setContentKeyword(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">Internal Treatment Link</label>
                <select
                  name="treatmentHref"
                  value={treatmentHref}
                  onChange={(e) => setTreatmentHref(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                >
                  <option value="/treatments/prep-pep">PrEP &amp; PEP</option>
                  <option value="/treatments/hiv-treatment">HIV Treatment</option>
                  <option value="/treatments/sti-testing">STI Testing</option>
                  <option value="/treatments/erectile-dysfunction">Erectile Dysfunction</option>
                  <option value="/treatments/premature-ejaculation">Premature Ejaculation</option>
                  <option value="/sexual-treatment-in-delhi">Delhi Treatment Hub</option>
                </select>
              </div>
              <div className="sm:col-span-4 flex flex-wrap items-center gap-3">
                <button type="submit" disabled={claudePending} className="btn btn-primary">
                  {claudePending ? "Generating with Claude..." : "Generate AEO/GEO Article"}
                </button>
                {claudeState?.notice && claudeState.mode === "content" && (
                  <span className="text-xs text-foreground/70">{claudeState.notice}</span>
                )}
              </div>
            </form>
          </div>

          <form action={pubAction} className="card space-y-4">
            <h4 className="font-semibold">Review &amp; Publish to Blog (Auto-Sitemap + Auto-IndexNow)</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">SEO Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">Slug (/resources/...)</label>
                <input
                  type="text"
                  name="slug"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">Meta Description</label>
                <input
                  type="text"
                  name="excerpt"
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/70 mb-1">Tags</label>
                <input
                  type="text"
                  name="tags"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/70 mb-1">Article HTML</label>
              <textarea
                name="html"
                rows={9}
                required
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-xs font-mono"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" disabled={pubPending} className="btn btn-primary">
                {pubPending ? "Publishing..." : "Publish & Auto-Index"}
              </button>
              <button
                type="submit"
                formAction={draftAction}
                disabled={draftPending}
                className="btn btn-ghost border border-black/15 dark:border-white/15"
              >
                {draftPending ? "Saving Draft..." : "Save as Draft (Human Review)"}
              </button>
            </div>
            {pubState?.error && <p className="text-sm text-red-600">{pubState.error}</p>}
            {draftState?.error && <p className="text-sm text-red-600">{draftState.error}</p>}
            {draftState?.ok && (
              <p className="text-sm text-amber-700 dark:text-amber-300">
                Saved to Human Review Queue (unpublished draft). Edit &amp; approve from Dashboard.
              </p>
            )}
            {pubState?.ok && pubState.slug && (
              <p className="text-sm text-emerald-700 dark:text-emerald-300">
                Published &amp; Indexed!{" "}
                <Link href={`/resources/${pubState.slug}`} className="underline font-medium">
                  Open /resources/{pubState.slug} →
                </Link>
              </p>
            )}
          </form>

          {/* Internal Linking Engine */}
          <form action={linkAction} className="card space-y-3">
            <h4 className="font-semibold">Internal Linking Engine</h4>
            <p className="text-xs text-foreground/70">
              Automatically finds relevant treatment pages &amp; older blog posts to link inside your new article.
            </p>
            <input type="hidden" name="text" value={`${title} ${excerpt} ${html}`} />
            <button type="submit" disabled={linkPending} className="btn btn-ghost text-sm border border-black/15">
              {linkPending ? "Scanning Site..." : "Suggest Internal Links for This Draft"}
            </button>
            {linkState?.links && (
              <ul className="divide-y divide-black/10 dark:divide-white/10 text-sm pt-2">
                {linkState.links.map((l) => (
                  <li key={l.url} className="py-2 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-medium">{l.title}</span>{" "}
                      <span className="text-xs text-foreground/60">({l.url})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHtml((prev) => `${prev}\n<p>Related care: <a href="${l.url}">${l.title}</a></p>`)
                      }
                      className="btn btn-ghost !py-1 !px-2 text-xs"
                    >
                      + Insert Link
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      )}

      {/* 02 APPOINTMENT */}
      {activeTab === "appointment" && (
        <div className="card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold">02 · Appointment Pages &amp; AI Attributes</h3>
              <p className="text-sm text-foreground/70">
                Search &amp; AI-ready booking routes with MedicalClinic + Physician attributes, hours, and consultation modes.
              </p>
            </div>
            <Link href="/admin/appointments" className="btn btn-primary text-sm">
              Manage Appointments →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">/appointments</p>
              <p className="font-semibold mt-1">Main Booking Hub</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">✓ In Sitemap · MedicalClinic Schema</p>
            </div>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">/appointments/online</p>
              <p className="font-semibold mt-1">Online Video/Phone Consult</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">✓ Pan-India Teleconsultation Ready</p>
            </div>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">/appointments/offline</p>
              <p className="font-semibold mt-1">In-Clinic (Saket, New Delhi)</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">✓ Local NAP + Metro Landmark Linked</p>
            </div>
          </div>

          <div className="rounded-lg bg-[var(--muted)]/50 p-4 text-sm space-y-1">
            <p className="font-medium">Live Booking Funnel Summary</p>
            <p className="text-foreground/75">
              Total Requests: <strong>{stats.totalAppointments}</strong> · New:{" "}
              <strong>{stats.newAppointments}</strong> · Confirmed:{" "}
              <strong>{stats.confirmedAppointments}</strong>
            </p>
          </div>
        </div>
      )}

      {/* 03 ON-PAGE COPY */}
      {activeTab === "onpage" && (
        <div className="card space-y-4">
          <h3 className="text-lg font-semibold">03 · On-Page Copy Optimizer (Claude AI)</h3>
          <p className="text-sm text-foreground/70">
            Generate high-converting H1, Meta Title, Meta Description, Hero Subcopy, and Trust Bullets for landing &amp; treatment pages.
          </p>

          <form action={claudeAction} className="grid gap-3 sm:grid-cols-3 items-end">
            <input type="hidden" name="mode" value="onpage" />
            <div>
              <label className="block text-xs font-medium text-foreground/70 mb-1">Page / Treatment</label>
              <input
                type="text"
                name="topic"
                value={onpageTopic}
                onChange={(e) => setOnpageTopic(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/70 mb-1">Target Keyword</label>
              <input
                type="text"
                name="keyword"
                value={onpageKeyword}
                onChange={(e) => setOnpageKeyword(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              />
            </div>
            <button type="submit" disabled={claudePending} className="btn btn-primary">
              {claudePending ? "Optimizing..." : "Generate On-Page Copy"}
            </button>
          </form>

          {claudeState?.mode === "onpage" && claudeState.copyText && (
            <div className="space-y-2">
              {claudeState.notice && <p className="text-xs text-foreground/70">{claudeState.notice}</p>}
              <textarea
                readOnly
                rows={12}
                value={claudeState.copyText}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
              />
            </div>
          )}
        </div>
      )}

      {/* 04 PROGRAMMATIC PAGES */}
      {activeTab === "programmatic" && (
        <div className="space-y-6">
          <form action={bulkAction} className="card space-y-4">
            <div>
              <h3 className="text-lg font-semibold">04 · Programmatic Local SEO Pages (/care/[slug])</h3>
              <p className="text-sm text-foreground/70">
                Generate scalable Service × Delhi NCR Location pages with FAQPage + MedicalWebPage schemas, auto-added to sitemap.xml &amp; pinged to IndexNow.
              </p>
              <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                Retired: /care/* pages were thin near-duplicates, so every /care/ URL now 301-redirects to its in-depth
                treatment page. Generating more here will not create visible pages. For local SEO use the
                /sexologist-in-* area pages instead.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-foreground/70 mb-2">Select Services</p>
                <div className="space-y-1.5">
                  {SERVICES_LIST.map((srv) => (
                    <label key={srv} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" name="services" value={srv} defaultChecked={srv === "PEP within 72 Hours"} />
                      <span>{srv}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-foreground/70 mb-2">Select Delhi NCR Locations</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {DELHI_LOCATIONS.map((loc) => (
                    <label key={loc} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" name="locations" value={loc} defaultChecked={loc === "Saket" || loc === "South Delhi"} />
                      <span>{loc}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" disabled={bulkPending} className="btn btn-primary">
              {bulkPending ? "Generating Pages..." : "Generate & Auto-Index Programmatic Pages"}
            </button>

            {bulkState?.error && <p className="text-sm text-red-600">{bulkState.error}</p>}
            {bulkState?.ok && (
              <p className="text-sm text-emerald-700 dark:text-emerald-300">
                Created {bulkState.created} new page(s), skipped {bulkState.skipped} existing. Sitemap updated &amp; IndexNow pinged!
              </p>
            )}
          </form>

          <div className="card space-y-3">
            <h4 className="font-semibold">Live Programmatic Pages ({programmaticPages.length})</h4>
            {programmaticPages.length === 0 ? (
              <p className="text-sm text-foreground/70">No programmatic pages yet. Select services and locations above to generate them.</p>
            ) : (
              <ul className="divide-y divide-black/10 dark:divide-white/10">
                {programmaticPages.map((p) => (
                  <li key={p.slug} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium truncate">{p.title}</p>
                      <p className="text-xs text-foreground/60">/care/{p.slug}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link href={`/care/${p.slug}`} className="btn btn-ghost !py-1 !px-2.5 text-xs">
                        View
                      </Link>
                      <form action={deleteProgrammaticPageAction}>
                        <input type="hidden" name="slug" value={p.slug} />
                        <button type="submit" className="btn btn-ghost !py-1 !px-2.5 text-xs text-red-600">
                          Delete
                        </button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* 05 TECHNICAL */}
      {activeTab === "technical" && (
        <div className="card space-y-5">
          <div>
            <h3 className="text-lg font-semibold">05 · Technical SEO, Schema &amp; AI Crawler Access</h3>
            <p className="text-sm text-foreground/70">
              Domain: <strong>{siteUrl}</strong> · IndexNow:{" "}
              <strong>{indexNowConfigured ? "Configured" : "Not Set (add INDEXNOW_KEY)"}</strong>
            </p>
          </div>

          <form action={indexAction} className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs font-medium text-foreground/70 mb-1">
                Optional single path (blank = ping ALL pages, blogs &amp; /care/*)
              </label>
              <input
                type="text"
                name="customPath"
                placeholder="/treatments/prep-pep"
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              />
            </div>
            <button type="submit" disabled={indexPending} className="btn btn-primary">
              {indexPending ? "Pinging IndexNow..." : "Ping IndexNow Now"}
            </button>
          </form>

          {indexState && (
            <p className={`text-sm ${indexState.ok ? "text-emerald-600" : "text-amber-700 dark:text-amber-300"}`}>
              {indexState.message} ({indexState.timestamp})
            </p>
          )}

          <div className="flex flex-wrap gap-2 text-sm pt-2 border-t border-black/10 dark:border-white/10">
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="btn btn-ghost !py-1.5 !px-3 border border-black/10">
              /sitemap.xml ↗
            </a>
            <a href="/robots.txt" target="_blank" rel="noreferrer" className="btn btn-ghost !py-1.5 !px-3 border border-black/10">
              /robots.txt ↗
            </a>
            <a href="/llms.txt" target="_blank" rel="noreferrer" className="btn btn-ghost !py-1.5 !px-3 border border-black/10">
              /llms.txt (GEO) ↗
            </a>
            <a
              href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(siteUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost !py-1.5 !px-3 border border-black/10"
            >
              Google Rich Results Test ↗
            </a>
          </div>
        </div>
      )}

      {/* 06 ORGANIC SHOPPING / FEED */}
      {activeTab === "shopping" && (
        <div className="card space-y-4">
          <h3 className="text-lg font-semibold">06 · Organic Shopping &amp; Service Feed (Google &amp; ChatGPT)</h3>
          <p className="text-sm text-foreground/70">
            Structured consultation &amp; treatment catalog feed tuned for Google Business, Merchant/Service listings, and AI shopping/recommendation agents.
          </p>
          <div className="rounded-lg bg-[var(--muted)]/60 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-foreground/60">Live JSON Service Feed Endpoint</p>
              <p className="font-mono text-sm font-medium">{siteUrl}/api/feed.json</p>
            </div>
            <a href="/api/feed.json" target="_blank" rel="noreferrer" className="btn btn-primary text-sm">
              Open /api/feed.json ↗
            </a>
          </div>
          <ul className="text-sm text-foreground/80 list-disc pl-5 space-y-1">
            <li>Includes 7 core clinical services (HIV/ART, PEP 72h, PrEP, STI Testing, ED, PE, VIP Consultation).</li>
            <li>Each item includes direct booking link, service type, availability, and Delhi NCR / Pan-India coverage.</li>
          </ul>
        </div>
      )}

      {/* 07 COMMUNITY ENGAGEMENT */}
      {activeTab === "community" && (
        <div className="card space-y-4">
          <h3 className="text-lg font-semibold">07 · Community Engagement Generator (Reddit, Quora &amp; Medium)</h3>
          <p className="text-sm text-foreground/70">
            AI engines heavily cite Reddit, Quora, and Medium. Generate helpful, non-spammy medical answers with Claude AI.
          </p>

          <form action={claudeAction} className="grid gap-3 sm:grid-cols-4 items-end">
            <input type="hidden" name="mode" value="community" />
            <div>
              <label className="block text-xs font-medium text-foreground/70 mb-1">Platform</label>
              <select
                name="platform"
                value={communityPlatform}
                onChange={(e) => setCommunityPlatform(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              >
                <option value="Reddit">Reddit (r/delhi, r/AskIndia)</option>
                <option value="Quora">Quora</option>
                <option value="Medium">Medium Article</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-foreground/70 mb-1">Question / Thread Topic</label>
              <input
                type="text"
                name="topic"
                value={communityTopic}
                onChange={(e) => setCommunityTopic(e.target.value)}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
              />
            </div>
            <button type="submit" disabled={claudePending} className="btn btn-primary">
              {claudePending ? "Drafting..." : "Draft Answer"}
            </button>
          </form>

          {claudeState?.mode === "community" && claudeState.copyText && (
            <div className="space-y-2">
              {claudeState.notice && <p className="text-xs text-foreground/70">{claudeState.notice}</p>}
              <textarea
                readOnly
                rows={11}
                value={claudeState.copyText}
                className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
              />
            </div>
          )}
        </div>
      )}

      {/* 08 REPORTING & ANALYTICS */}
      {activeTab === "analytics" && (
        <div className="card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">08 · Visibility &amp; Revenue Reporting</h3>
              <p className="text-sm text-foreground/70">
                Real-time clinic funnel metrics tied to organic content &amp; appointment requests.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span>Avg Consultation Fee (₹):</span>
              <input
                type="number"
                value={avgFee}
                onChange={(e) => setAvgFee(Number(e.target.value) || 0)}
                className="w-24 rounded-md border border-black/15 dark:border-white/15 bg-background px-2 py-1 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">Organic Content Assets</p>
              <p className="text-2xl font-semibold mt-1">{stats.totalPosts + stats.programmaticCount}</p>
              <p className="text-xs text-foreground/60 mt-1">
                {stats.totalPosts} blogs + {stats.programmaticCount} local pages
              </p>
            </div>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">Total Appointments</p>
              <p className="text-2xl font-semibold mt-1">{stats.totalAppointments}</p>
              <p className="text-xs text-foreground/60 mt-1">{stats.confirmedAppointments} confirmed</p>
            </div>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">Estimated Pipeline Value</p>
              <p className="text-2xl font-semibold mt-1">
                ₹{(stats.totalAppointments * avgFee).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-foreground/60 mt-1">Based on ₹{avgFee}/consult</p>
            </div>
            <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
              <p className="text-xs text-foreground/60">Confirmed Revenue Est.</p>
              <p className="text-2xl font-semibold mt-1">
                ₹{(stats.confirmedAppointments * avgFee).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-foreground/60 mt-1">Google Ads tag AW-17581315055 active</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-2">Top Requested Services</h4>
            {stats.topServices.length === 0 ? (
              <p className="text-sm text-foreground/70">No appointment data yet.</p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-3">
                {stats.topServices.map((s) => (
                  <div key={s.service} className="rounded-md bg-[var(--muted)]/50 px-3 py-2 flex items-center justify-between text-sm">
                    <span className="truncate">{s.service}</span>
                    <span className="font-semibold">{s.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
