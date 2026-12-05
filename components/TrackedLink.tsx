"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** analytics label, e.g. "call_hero" or "whatsapp_sticky" */
  track: string;
  children: ReactNode;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Plain <a> that reports a Google Ads conversion + GA event on click,
 * without blocking navigation (tel:, wa.me links open immediately).
 */
export default function TrackedLink({ track, onClick, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        try {
          window.gtag?.("event", "conversion", { send_to: "AW-17581315055/fEzyCLWQ-6obEO-ntr9B", value: 1.0, currency: "INR" });
          window.gtag?.("event", "contact_click", { method: track });
        } catch {
          /* analytics must never break the CTA */
        }
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
