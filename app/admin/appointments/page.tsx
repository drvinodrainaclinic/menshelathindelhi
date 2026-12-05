import { redirect } from "next/navigation";
import { getAppointmentsAction } from "@/lib/actions";
import { AppointmentControls } from "@/components/AppointmentControls";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminAppointmentsPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const rows = await getAppointmentsAction();
  const newCount = rows.filter((r) => !r.status || r.status === "new").length;
  const confirmedCount = rows.filter((r) => r.status === "confirmed").length;
  const completedCount = rows.filter((r) => r.status === "completed").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Appointment Inbox ({rows.length})</h1>
        <p className="text-sm text-foreground/70">
          All bookings from the site popup modal and appointment pages appear here in real time.
        </p>
      </div>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
        <div className="card">
          <p className="text-xs text-foreground/60">Total Requests</p>
          <p className="text-xl font-semibold mt-1">{rows.length}</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">New</p>
          <p className="text-xl font-semibold mt-1 text-amber-600">{newCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Confirmed</p>
          <p className="text-xl font-semibold mt-1 text-emerald-600">{confirmedCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-foreground/60">Completed</p>
          <p className="text-xl font-semibold mt-1">{completedCount}</p>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="text-foreground/70">No appointments yet. Requests will appear here.</p>
      ) : (
        <div className="space-y-3">
          {rows.map((a) => (
            <div key={a.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{a.name}</p>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full uppercase font-medium ${
                        a.status === "confirmed"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : a.status === "completed"
                            ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      }`}
                    >
                      {a.status || "new"}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/75 mt-1">
                    {a.phone} {a.email && `· ${a.email}`}
                  </p>
                  <p className="text-sm text-foreground/75">
                    {new Date(a.date).toLocaleDateString("en-IN")} {a.time && `at ${a.time}`} · {a.service}
                  </p>
                  {a.message && <p className="text-sm text-foreground/70 mt-1">{a.message}</p>}
                  <p className="text-xs text-foreground/50 mt-1">
                    Submitted {new Date(a.created_at).toLocaleString("en-IN")}
                  </p>
                </div>
                <AppointmentControls id={a.id} status={a.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
