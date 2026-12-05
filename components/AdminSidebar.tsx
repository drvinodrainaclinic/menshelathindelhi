"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Stethoscope,
  PenSquare,
  Upload,
  CalendarCheck,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Activity,
  Bot,
} from "lucide-react";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
      { href: "/admin/seo", label: "SEO & AI Growth", icon: Sparkles },
      { href: "/admin/audit", label: "Crawl & CWV Audit", icon: Activity },
      { href: "/admin/ai-visibility", label: "AI Visibility (GEO)", icon: Bot },
    ],
  },
  {
    label: "Content & Care",
    items: [
      { href: "/admin/treatments", label: "Treatments", icon: Stethoscope },
      { href: "/admin/new", label: "New Blog Post", icon: PenSquare },
      { href: "/admin/import", label: "Import Posts", icon: Upload },
    ],
  },
  {
    label: "Clinic",
    items: [
      { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

const EXTERNAL_LINKS = [
  { href: "/", label: "Live Website" },
  { href: "/treatments", label: "Treatments Directory" },
  { href: "/resources", label: "Public Blog" },
];

export default function AdminSidebar({
  logoutAction,
}: {
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="px-2 pb-3 border-b border-black/10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
            Admin Panel
          </p>
          <p className="font-semibold text-base mt-0.5 truncate">Dr. Vinod Raina Clinic</p>
        </div>

        <nav className="space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-foreground/50">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      active
                        ? "bg-[var(--brand)] text-white shadow-sm"
                        : "text-foreground/80 hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}

          <div className="space-y-1 pt-2 border-t border-black/10 dark:border-white/10">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-foreground/50">
              Quick Links
            </p>
            {EXTERNAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-foreground/70 hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <form action={logoutAction} className="pt-4 border-t border-black/10 dark:border-white/10">
        <button
          type="submit"
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Log out</span>
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-black/10 dark:border-white/10 bg-card">
        <div>
          <p className="text-xs font-semibold text-[var(--brand)]">Admin Panel</p>
          <p className="text-sm font-semibold">Dr. Vinod Raina Clinic</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn btn-ghost !p-2"
          aria-label="Toggle admin menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-background border-r border-black/10 dark:border-white/10 h-full overflow-y-auto">
            {sidebarContent}
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-black/10 dark:border-white/10 bg-[var(--muted)]/30 min-h-[calc(100vh-64px)] sticky top-16 self-start">
        {sidebarContent}
      </aside>
    </>
  );
}
