import Link from "next/link";
import { redirect } from "next/navigation";
import { getAllPosts, getAppointmentsAction } from "@/lib/actions";
import { getAllTreatments } from "@/lib/treatment-actions";
import { DeleteButton } from "@/components/DeleteButton";
import { isAdmin } from "@/lib/auth";
import { blogPosts as fallback } from "@/data/blog";

export default async function AdminDashboardPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const [dbPosts, appointments, treatments] = await Promise.all([
    getAllPosts().catch(() => []),
    getAppointmentsAction().catch(() => []),
    getAllTreatments().catch(() => []),
  ]);

  const posts = dbPosts.length > 0 ? dbPosts : fallback;
  const newAppointments = appointments.filter((a) => a.status === "new" || !a.status).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard Overview</h1>
          <p className="text-sm text-foreground/70">
            Manage blog posts, dynamic treatments, appointments, and SEO/AI growth.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/seo" className="btn btn-ghost text-sm">
            SEO &amp; AI Growth
          </Link>
          <Link href="/admin/new" className="btn btn-primary text-sm">
            + Create Blog Post
          </Link>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/new" className="card hover:shadow-md transition">
          <p className="text-xs text-foreground/60">Blog Posts</p>
          <p className="text-2xl font-semibold mt-1">{posts.length}</p>
          <p className="text-xs text-[var(--brand)] mt-1">Write new article →</p>
        </Link>
        <Link href="/admin/treatments" className="card hover:shadow-md transition">
          <p className="text-xs text-foreground/60">Dynamic Treatments</p>
          <p className="text-2xl font-semibold mt-1">{treatments.length}</p>
          <p className="text-xs text-[var(--brand)] mt-1">Edit treatment pages →</p>
        </Link>
        <Link href="/admin/appointments" className="card hover:shadow-md transition">
          <p className="text-xs text-foreground/60">Appointments</p>
          <p className="text-2xl font-semibold mt-1">{appointments.length}</p>
          <p className="text-xs text-foreground/60 mt-1">{newAppointments} new request(s)</p>
        </Link>
        <Link href="/admin/seo" className="card hover:shadow-md transition">
          <p className="text-xs text-foreground/60">SEO, AEO &amp; GEO</p>
          <p className="text-2xl font-semibold mt-1">8 Pillars</p>
          <p className="text-xs text-[var(--brand)] mt-1">Open Growth Center →</p>
        </Link>
      </div>

      {/* All Blog Posts */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Blog Posts ({posts.length})</h2>
          <Link href="/admin/import" className="text-sm text-[var(--brand)] hover:underline">
            Bulk Import JSON →
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-foreground/70">
            No posts yet.{" "}
            <Link href="/admin/new" className="text-brand underline">
              Create one
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 rounded-lg overflow-hidden bg-card">
            {posts.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center gap-3 p-3.5">
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{p.title}</p>
                  <p className="text-xs text-foreground/60 truncate">
                    /resources/{p.slug} · {new Date(p.date).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link href={`/resources/${p.slug}`} target="_blank" className="btn btn-ghost !py-1.5 !px-2.5 text-xs">
                    View
                  </Link>
                  <Link href={`/admin/edit/${p.slug}`} className="btn btn-primary !py-1.5 !px-2.5 text-xs">
                    Edit
                  </Link>
                  <DeleteButton slug={p.slug} title={p.title} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
