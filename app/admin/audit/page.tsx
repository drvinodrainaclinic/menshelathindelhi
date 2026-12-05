import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { runCrawlAudit } from "@/lib/growth-engine";
import AdminAuditClient from "@/components/AdminAuditClient";

export const metadata = {
  title: "Crawl & Core Web Vitals Audit | Admin",
};

export default async function AdminAuditPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const audit = await runCrawlAudit();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Technical Crawl &amp; Core Web Vitals Audit</h1>
        <p className="text-sm text-foreground/70">
          Automated checks for duplicate titles, thin pages, broken internal links, missing alt text, content refresh candidates, and PageSpeed Insights.
        </p>
      </div>

      <AdminAuditClient initialAudit={audit} />
    </div>
  );
}
