"use client";

import { usePathname } from "next/navigation";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export default function FloatingContacts() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Mobile: sticky action bar — the #1 driver of calls from Google Ads & local search */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-black/10 bg-white/95 backdrop-blur md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <TrackedLink track="call_sticky" href={PHONE_TEL} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-[var(--brand)]">
          <Phone className="h-5 w-5" aria-hidden /> Call
        </TrackedLink>
        <TrackedLink
          track="whatsapp_sticky"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-[#128c4b]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
        </TrackedLink>
        <a href="/appointments" className="m-1.5 flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[var(--brand)] text-xs font-semibold text-white">
          <CalendarCheck className="h-5 w-5" aria-hidden /> Book Now
        </a>
      </nav>

      {/* Desktop: floating WhatsApp + call */}
      <div className="fixed bottom-5 left-5 z-40 hidden flex-col gap-2 md:flex">
        <TrackedLink
          track="whatsapp_float"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp shadow-lg"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
        </TrackedLink>
        <TrackedLink track="call_float" href={PHONE_TEL} className="btn btn-ghost bg-white shadow-lg" aria-label={`Call ${PHONE_DISPLAY}`}>
          <Phone className="h-4 w-4 text-[var(--brand)]" aria-hidden /> {PHONE_DISPLAY}
        </TrackedLink>
      </div>
    </>
  );
}
