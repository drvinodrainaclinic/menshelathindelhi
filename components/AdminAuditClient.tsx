"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  runPageSpeedAction,
  runAdvancedClaudeToolAction,
  type CrawlAuditReport,
} from "@/lib/growth-engine";
import { SITE_URL } from "@/lib/seo";

export default function AdminAuditClient({
  initialAudit,
}: {
  initialAudit: CrawlAuditReport;
}) {
  const [psState, psAction, psPending] = useActionState(runPageSpeedAction, null);
  const [refreshState, refreshAction, refreshPending] = useActionState(
    runAdvancedClaudeToolAction,
    null
  );
  const [selectedSlug, setSelectedSlug] = useState<string>("");

  const highCount = initialAudit.issues.filter((i) => i.severity === "high").length;
  const medCount = initialAudit.issues.filter((i) => i.severity === "medium").length;

  return (
    <div className="space-y-8">
      {/* Audit Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <p className="text-xs text-foreground/60">Pages Audited</p>
          <p className="text-2xl font-semibold mt-1">{initialAudit.totalPages}</p>
          <p className="text-xs text-foreground/60 mt-1">Blogs + Treatments + Care + Core</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">High-Priority Issues</p>
          <p className="text-2xl font-semibold mt-1 text-red-600">{highCount}</p>
          <p className="text-xs text-foreground/60 mt-1">Broken links / Thin / Duplicate</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Medium Issues</p>
          <p className="text-2xl font-semibold mt-1 text-amber-600">{medCount}</p>
          <p className="text-xs text-foreground/60 mt-1">Short meta / Missing alt</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Refresh Candidates</p>
          <p className="text-2xl font-semibold mt-1">{initialAudit.refreshCandidates.length}</p>
          <p className="text-xs text-foreground/60 mt-1">Posts &gt;90 days or &lt;300 words</p>
        </div>
      </div>

      {/* Core Web Vitals (PageSpeed API) */}
      <section className="card space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Core Web Vitals Monitor (Google PageSpeed API)</h3>
          <p className="text-sm text-foreground/70">
            Test live Mobile or Desktop Performance, SEO, Accessibility, LCP &amp; CLS for {SITE_URL}.
          </p>
        </div>

        <form action={psAction} className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-medium text-foreground/70 mb-1">Target URL</label>
            <input
              type="url"
              name="url"
              defaultValue={SITE_URL}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground/70 mb-1">Device</label>
            <select
              name="strategy"
              defaultValue="mobile"
              className="rounded-md border border-black/15 dark:border-white/15 bg-background px-3 py-2 text-sm"
            >
              <option value="mobile">Mobile</option>
              <option value="desktop">Desktop</option>
            </select>
          </div>
          <button type="submit" disabled={psPending} className="btn btn-primary">
            {psPending ? "Running PageSpeed..." : "Run PageSpeed Test"}
          </button>
        </form>

        {psState?.error && <p className="text-sm text-red-600">{psState.error}</p>}
        {psState?.ok && (
          <div className="grid gap-3 sm:grid-cols-5 pt-2">
            <div className="rounded-lg bg-[var(--muted)]/60 p-3">
              <p className="text-xs text-foreground/60">Performance ({psState.strategy})</p>
              <p className="text-xl font-semibold">{psState.performance}/100</p>
            </div>
            <div className="rounded-lg bg-[var(--muted)]/60 p-3">
              <p className="text-xs text-foreground/60">SEO Score</p>
              <p className="text-xl font-semibold">{psState.seo}/100</p>
            </div>
            <div className="rounded-lg bg-[var(--muted)]/60 p-3">
              <p className="text-xs text-foreground/60">Accessibility</p>
              <p className="text-xl font-semibold">{psState.accessibility}/100</p>
            </div>
            <div className="rounded-lg bg-[var(--muted)]/60 p-3">
              <p className="text-xs text-foreground/60">LCP</p>
              <p className="text-xl font-semibold">{psState.lcp}</p>
            </div>
            <div className="rounded-lg bg-[var(--muted)]/60 p-3">
              <p className="text-xs text-foreground/60">CLS</p>
              <p className="text-xl font-semibold">{psState.cls}</p>
            </div>
          </div>
        )}
      </section>

      {/* Crawl Issues List */}
      <section className="card space-y-3">
        <h3 className="text-lg font-semibold">Crawl Audit Findings ({initialAudit.issues.length})</h3>
        {initialAudit.issues.length === 0 ? (
          <p className="text-sm text-emerald-600">No duplicate titles, broken links, or missing alt issues found!</p>
        ) : (
          <ul className="divide-y divide-black/10 dark:divide-white/10">
            {initialAudit.issues.map((iss, idx) => (
              <li key={idx} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <span
                    className={`inline-block text-[11px] font-semibold uppercase px-2 py-0.5 rounded mr-2 ${
                      iss.severity === "high"
                        ? "bg-red-500/15 text-red-700 dark:text-red-300"
                        : iss.severity === "medium"
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "bg-black/10 dark:bg-white/10"
                    }`}
                  >
                    {iss.type.replace("_", " ")}
                  </span>
                  <Link href={iss.url} target="_blank" className="font-medium underline">
                    {iss.url}
                  </Link>
                  <p className="text-xs text-foreground/70 mt-0.5">{iss.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Content Refresh Bot */}
      <section className="card space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Content Refresh Bot</h3>
          <p className="text-sm text-foreground/70">
            Detects older or short blog posts and generates updated Answer-First sections &amp; citable comparison tables for human review.
          </p>
        </div>

        {initialAudit.refreshCandidates.length === 0 ? (
          <p className="text-sm text-foreground/70">All blog posts are fresh and well-structured.</p>
        ) : (
          <ul className="divide-y divide-black/10 dark:divide-white/10">
            {initialAudit.refreshCandidates.map((c) => (
              <li key={c.slug} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-sm">{c.title}</p>
                  <p className="text-xs text-foreground/65">{c.reason}</p>
                </div>
                <form
                  action={refreshAction}
                  onSubmit={() => setSelectedSlug(c.slug)}
                  className="flex items-center gap-2"
                >
                  <input type="hidden" name="tool" value="refresh" />
                  <input type="hidden" name="input" value={c.title} />
                  <button type="submit" disabled={refreshPending} className="btn btn-ghost !py-1.5 !px-3 text-xs border border-black/15">
                    {refreshPending && selectedSlug === c.slug ? "Refreshing..." : "Generate Refresh"}
                  </button>
                  <Link href={`/admin/edit/${c.slug}`} className="btn btn-primary !py-1.5 !px-3 text-xs">
                    Edit Post
                  </Link>
                </form>
              </li>
            ))}
          </ul>
        )}

        {refreshState?.tool === "refresh" && refreshState.output && (
          <div className="space-y-2 pt-2">
            {refreshState.notice && <p className="text-xs text-foreground/70">{refreshState.notice}</p>}
            <textarea
              readOnly
              rows={8}
              value={refreshState.output}
              className="w-full rounded-md border border-black/15 dark:border-white/15 bg-background p-3 text-xs font-mono"
            />
          </div>
        )}
      </section>
    </div>
  );
}
