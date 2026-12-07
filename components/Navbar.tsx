"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import TreatmentMegaMenu from "@/components/TreatmentMegaMenu";
import ResourcesMegaMenu from "@/components/ResourcesMegaMenu";
import ServicesMegaMenu from "@/components/ServicesMegaMenu";
import { useEffect, useRef, useState } from "react";
import { Phone, Search, X, ChevronDown, MessageCircle, Instagram, Youtube } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/contact";

type MobileLink = { href: string; label: string; strong?: boolean };
const MOBILE_GROUPS: { id: string; label: string; links: MobileLink[] }[] = [
  {
    id: "treatment",
    label: "Treatments",
    links: [
      { href: "/treatments", label: "All Treatments (38+)", strong: true },
      { href: "/treatments/hiv-treatment", label: "HIV Treatment & ART" },
      { href: "/treatments/prep-pep", label: "PEP (72 hrs) & PrEP" },
      { href: "/treatments/sti-testing", label: "STI / STD Testing" },
      { href: "/treatments/hiv-aids-testing", label: "HIV Testing" },
      { href: "/treatments/erectile-dysfunction", label: "Erectile Dysfunction" },
      { href: "/treatments/premature-ejaculation", label: "Premature Ejaculation" },
      { href: "/treatments/low-libido", label: "Low Libido" },
      { href: "/treatments/performance-anxiety", label: "Performance Anxiety" },
      { href: "/sexual-treatment-in-delhi", label: "Delhi Treatment Hub" },
    ],
  },
  {
    id: "services",
    label: "Services",
    links: [
      { href: "/services", label: "All Services", strong: true },
      { href: "/services/vip-consultation", label: "VIP Consultation" },
      { href: "/appointments/online", label: "Online Consultation" },
      { href: "/appointments/offline", label: "Clinic Visit (Saket)" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    links: [
      { href: "/resources", label: "Health Blog", strong: true },
      { href: "/sawal-jawab", label: "Sawal-Jawab (Q&A in Hindi)" },
      { href: "/sexologist-near-me", label: "Clinic location & routes" },
      { href: "/areas-we-serve", label: "Areas we serve (Delhi NCR)" },
      { href: "/vlog", label: "Doctor Videos (90+)" },
      { href: "/testimonials", label: "Patient Stories" },
      { href: "/faqs", label: "FAQs" },
    ],
  },
];

const navItems = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/treatments", label: "Treatments" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>("treatment");

  // Close the drawer on navigation, lock page scroll while open, Esc to close.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);
  // Desktop dropdowns open on hover. After a link inside one is clicked we force-close it
  // until the mouse leaves that nav item (otherwise hover/focus keeps it open after navigation).
  const [closedMenu, setClosedMenu] = useState<string | null>(null);
  const closeMenuAfterClick = (href: string) => (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setClosedMenu(href);
      (document.activeElement as HTMLElement | null)?.blur();
    }
  };

  return (
    <header className="sticky top-0 z-[60] border-b border-black/10 bg-white">
      <div className="container-page">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Dr. Vinod Raina Clinic — home">
            <Image src="/logo-mark.svg" alt="" width={40} height={40} priority className="h-10 w-10 shrink-0" />
            <span className="leading-tight">
              <span className="block font-extrabold text-[15px] sm:text-base text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors">Dr. Vinod Raina Clinic</span>
              <span className="hidden sm:block text-[11px] font-medium text-foreground/60">HIV &amp; Sexual Health · Saket, Delhi</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href === "/treatments" && pathname.startsWith("/treatments"));
              const isTreatment = item.href === "/treatments";
              const isResources = item.href === "/resources";
              const isServices = item.href === "/services";
              return (
                <div
                  key={item.href}
                  className="relative group flex h-16 items-center"
                  onMouseLeave={() => setClosedMenu((c) => (c === item.href ? null : c))}
                  onClickCapture={closeMenuAfterClick(item.href)}
                >
                  <Link
                    href={item.href}
                    className={
                      "group/link relative py-2 text-foreground/80 transition-colors hover:text-[var(--brand)]" +
                      (active ? " text-[var(--brand)] font-medium" : "")
                    }
                  >
                    {item.label}
                    <span
                      className={
                        "absolute left-0 -bottom-0.5 h-0.5 bg-[var(--brand)] transition-all " +
                        (active ? "w-full" : "w-0 group-hover/link:w-full")
                      }
                    />
                  </Link>
                  {isTreatment && (
                    <div className={closedMenu === item.href ? "invisible opacity-0" : "invisible opacity-0 transition-all duration-150 delay-200 group-hover:visible group-hover:opacity-100 group-hover:delay-0 focus-within:visible focus-within:opacity-100"}>
                      <TreatmentMegaMenu />
                    </div>
                  )}
                  {isResources && (
                    <div className={closedMenu === item.href ? "invisible opacity-0" : "invisible opacity-0 transition-all duration-150 delay-200 group-hover:visible group-hover:opacity-100 group-hover:delay-0 focus-within:visible focus-within:opacity-100"}>
                      <ResourcesMegaMenu />
                    </div>
                  )}
                  {isServices && (
                    <div className={closedMenu === item.href ? "invisible opacity-0" : "invisible opacity-0 transition-all duration-150 delay-200 group-hover:visible group-hover:opacity-100 group-hover:delay-0 focus-within:visible focus-within:opacity-100"}>
                      <ServicesMegaMenu />
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => document.dispatchEvent(new CustomEvent("open-search"))}
              aria-label="Search"
              className="hidden sm:inline-flex btn btn-ghost text-sm px-3"
            >
              <Search className="h-4 w-4" aria-hidden />
            </button>
            <TrackedLink track="call_header" href={PHONE_TEL} className="hidden lg:inline-flex items-center gap-2 px-2 text-sm font-bold text-[var(--ink)] hover:text-[var(--brand)]">
              <Phone className="h-4 w-4 text-[var(--brand)]" aria-hidden /> {PHONE_DISPLAY}
            </TrackedLink>
            <Link
              href="/appointments"
              className="ml-2 hidden sm:inline-flex btn btn-primary text-sm"
            >
              Book Now
            </Link>
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-black/10 hover:bg-black/5"
              aria-label="Open menu"
              aria-haspopup="true"
              aria-controls="mobile-menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              {/* Hamburger icon */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* ---------- Mobile drawer ---------- */}
      <div
        className={`fixed inset-0 z-[90] bg-[#0b2239]/60 transition-opacity duration-200 md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-y-0 left-0 z-[95] flex w-[88vw] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-200 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-black/10 px-4">
          <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
            <Image src="/logo-mark.svg" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
            <span className="font-extrabold text-[var(--ink)]">Dr. Vinod Raina Clinic</span>
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 hover:bg-black/5"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Mobile">
          <ul className="grid gap-1">
            <li>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3 py-3 text-base font-semibold ${pathname === "/" ? "bg-[var(--brand-contrast)] text-[var(--brand)]" : "text-[var(--ink)] hover:bg-black/5"}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3 py-3 text-base font-semibold ${pathname === "/about" ? "bg-[var(--brand-contrast)] text-[var(--brand)]" : "text-[var(--ink)] hover:bg-black/5"}`}
              >
                About Dr. Raina
              </Link>
            </li>
            {MOBILE_GROUPS.map((g) => {
              const isOpen = openGroup === g.id;
              return (
                <li key={g.id}>
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-semibold ${isOpen ? "bg-[var(--brand-contrast)] text-[var(--brand)]" : "text-[var(--ink)] hover:bg-black/5"}`}
                    aria-controls={`mobile-sub-${g.id}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : g.id)}
                  >
                    {g.label}
                    <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  {isOpen && (
                    <ul id={`mobile-sub-${g.id}`} className="mb-2 ml-3 mt-1 grid gap-0.5 border-l-2 border-[var(--brand-500)]/40 pl-2">
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block rounded-lg px-3 py-2.5 text-[15px] ${
                              pathname === l.href
                                ? "bg-[var(--brand-contrast)] font-semibold text-[var(--brand)]"
                                : l.strong
                                  ? "font-semibold text-[var(--brand)] hover:bg-black/5"
                                  : "text-[var(--ink)]/85 hover:bg-black/5"
                            }`}
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3 py-3 text-base font-semibold ${pathname === "/contact" ? "bg-[var(--brand-contrast)] text-[var(--brand)]" : "text-[var(--ink)] hover:bg-black/5"}`}
              >
                Contact &amp; Directions
              </Link>
            </li>
          </ul>
        </nav>

        <div className="shrink-0 grid gap-2 border-t border-black/10 p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              window.dispatchEvent(new Event("open-appointment-modal"));
            }}
            className="btn btn-primary btn-lg w-full"
          >
            Book Confidential Appointment
          </button>
          <div className="grid grid-cols-2 gap-2">
            <TrackedLink track="call_mobile_menu" href={PHONE_TEL} className="btn btn-ghost w-full">
              <Phone className="h-4 w-4 text-[var(--brand)]" aria-hidden /> Call
            </TrackedLink>
            <TrackedLink track="whatsapp_mobile_menu" href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </TrackedLink>
          </div>
          <div className="flex items-center justify-center gap-5 pt-1 text-sm font-semibold text-foreground/70">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-1.5 hover:text-[#dd2a7b]">
              <Instagram className="h-4 w-4" aria-hidden /> Instagram
            </a>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-1.5 hover:text-red-600">
              <Youtube className="h-4 w-4" aria-hidden /> YouTube
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
