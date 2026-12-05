import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { getAllPosts, getAppointmentsAction } from "@/lib/actions";
import { getProgrammaticPages } from "@/lib/growth-actions";
import { isClaudeConfigured } from "@/lib/claude";
import { blogPosts as fallbackPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/seo";
import SeoAutomationClient from "@/components/SeoAutomationClient";

export const metadata = {
  title: "SEO, AEO, GEO & Claude AI Growth Center | Admin",
};

export default async function AdminSeoPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const [dbPosts, appointments, programmaticPages] = await Promise.all([
    getAllPosts().catch(() => []),
    getAppointmentsAction().catch(() => []),
    getProgrammaticPages().catch(() => []),
  ]);

  const totalPosts = dbPosts.length > 0 ? dbPosts.length : fallbackPosts.length;
  const confirmedAppointments = appointments.filter((a) => a.status === "confirmed").length;
  const newAppointments = appointments.filter((a) => a.status === "new" || !a.status).length;

  const serviceCounts = new Map<string, number>();
  for (const a of appointments) {
    const key = a.service || "General Consultation";
    serviceCounts.set(key, (serviceCounts.get(key) || 0) + 1);
  }
  const topServices = Array.from(serviceCounts.entries())
    .map(([service, count]) => ({ service, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const claudeConfigured = isClaudeConfigured();
  const indexNowConfigured = Boolean(process.env.INDEXNOW_KEY?.trim());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Growth, SEO, AEO &amp; GEO Command Center</h2>
          <p className="text-sm text-foreground/70">
            8-pillar organic growth, Claude AI automation, programmatic pages, feeds &amp; live analytics.
          </p>
        </div>
        <Link href="/admin" className="btn btn-ghost text-sm">
          ← Back to Dashboard
        </Link>
      </div>

      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <p className="text-xs text-foreground/60">Live Domain</p>
          <p className="font-semibold mt-1 truncate">{SITE_URL}</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Canonical + Sitemap Active</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Claude AI Engine</p>
          <p className="font-semibold mt-1">{claudeConfigured ? "Connected" : "Template Mode"}</p>
          <p className="text-xs text-foreground/60 mt-1">
            {claudeConfigured ? "Live Anthropic API active" : "Add ANTHROPIC_API_KEY in .env"}
          </p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Indexed Content</p>
          <p className="font-semibold mt-1">{totalPosts + programmaticPages.length} Pages</p>
          <p className="text-xs text-foreground/60 mt-1">
            {totalPosts} blogs · {programmaticPages.length} /care/* pages
          </p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Appointments Funnel</p>
          <p className="font-semibold mt-1">{appointments.length} Total</p>
          <p className="text-xs text-foreground/60 mt-1">
            {newAppointments} new · {confirmedAppointments} confirmed
          </p>
        </div>
      </div>

      <SeoAutomationClient
        siteUrl={SITE_URL}
        claudeConfigured={claudeConfigured}
        indexNowConfigured={indexNowConfigured}
        stats={{
          totalPosts,
          programmaticCount: programmaticPages.length,
          totalAppointments: appointments.length,
          confirmedAppointments,
          newAppointments,
          topServices,
        }}
        programmaticPages={programmaticPages}
      />
    </div>
  );
}
