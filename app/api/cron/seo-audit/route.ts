import { NextResponse } from "next/server";
import { runCrawlAudit } from "@/lib/growth-engine";
import { pingIndexNowDetailed } from "@/lib/seo";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const audit = await runCrawlAudit();
  const indexRes = await pingIndexNowDetailed(["/", "/sitemap.xml", "/treatments", "/resources"]);

  return NextResponse.json({
    ok: true,
    timestamp: audit.timestamp,
    totalPages: audit.totalPages,
    issuesCount: audit.issues.length,
    refreshCandidatesCount: audit.refreshCandidates.length,
    indexNow: indexRes,
  });
}
