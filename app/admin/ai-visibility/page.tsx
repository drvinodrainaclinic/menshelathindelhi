import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getAiVisibilityHistory } from "@/lib/growth-engine";
import AiVisibilityClient from "@/components/AiVisibilityClient";

export const metadata = {
  title: "AI Visibility, Question Mining & Clustering | Admin",
};

export default async function AdminAiVisibilityPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const history = await getAiVisibilityHistory();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">AI Visibility (GEO), Question Mining &amp; Clustering</h1>
        <p className="text-sm text-foreground/70">
          Track AI citations, mine AEO questions, auto-generate Schema JSON-LD, and cluster keywords into topical hubs.
        </p>
      </div>

      <AiVisibilityClient history={history} />
    </div>
  );
}
