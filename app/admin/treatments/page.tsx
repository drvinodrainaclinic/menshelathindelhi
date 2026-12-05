import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getAllTreatments, deleteTreatmentAction } from "@/lib/treatment-actions";

export const metadata = {
  title: "Manage Treatments | Admin",
};

const CATEGORIES = ["Sexual Wellness", "Mental Health", "STI & STD"] as const;

export default async function AdminTreatmentsPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const treatments = await getAllTreatments();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Dynamic Treatments ({treatments.length})</h2>
          <p className="text-sm text-foreground/70">
            Edit any Sexual Wellness, Mental Health, or STI &amp; STD page — updates sync to sitemap.xml &amp; IndexNow automatically.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/treatments" target="_blank" className="btn btn-ghost text-sm">
            View Public Directory ↗
          </Link>
          <Link href="/admin/treatments/new" className="btn btn-primary text-sm">
            + New Treatment
          </Link>
        </div>
      </div>

      {CATEGORIES.map((cat) => {
        const items = treatments.filter((t) => t.category === cat);
        return (
          <section key={cat} className="space-y-3">
            <h3 className="text-lg font-semibold">
              {cat} ({items.length})
            </h3>
            <ul className="divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 rounded-lg overflow-hidden bg-card">
              {items.map((t) => (
                <li key={t.slug} className="flex flex-wrap items-center justify-between gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium truncate">{t.title}</p>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full ${
                          t.source === "db"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-black/5 dark:bg-white/10 text-foreground/70"
                        }`}
                      >
                        {t.source === "db" ? "Edited in DB" : "Default"}
                      </span>
                    </div>
                    <p className="text-xs text-foreground/60 truncate">/treatments/{t.slug}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/treatments/${t.slug}`}
                      target="_blank"
                      className="btn btn-ghost !py-1.5 !px-2.5 text-xs"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/treatments/${t.slug}`}
                      className="btn btn-primary !py-1.5 !px-2.5 text-xs"
                    >
                      Edit
                    </Link>
                    {t.source === "db" && (
                      <form action={deleteTreatmentAction}>
                        <input type="hidden" name="slug" value={t.slug} />
                        <button type="submit" className="btn btn-ghost !py-1.5 !px-2.5 text-xs text-red-600">
                          Reset
                        </button>
                      </form>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
