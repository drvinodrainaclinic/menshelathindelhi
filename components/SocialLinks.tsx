import { Instagram, Youtube } from "lucide-react";
import { INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/contact";

/** YouTube + Instagram buttons. `variant="dark"` for dark backgrounds (footer). */
export default function SocialLinks({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  const base = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5";
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={`${YOUTUBE_URL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer me" className={`${base} bg-red-600 text-white hover:bg-red-700`} aria-label="Dr. Vinod Raina on YouTube">
        <Youtube className="h-4 w-4" aria-hidden /> YouTube
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer me"
        className={`${base} text-white bg-[linear-gradient(45deg,#f58529,#dd2a7b,#8134af)] hover:brightness-110 ${variant === "light" ? "shadow-sm" : ""}`}
        aria-label="Dr. Vinod Raina on Instagram"
      >
        <Instagram className="h-4 w-4" aria-hidden /> Instagram
      </a>
    </div>
  );
}
