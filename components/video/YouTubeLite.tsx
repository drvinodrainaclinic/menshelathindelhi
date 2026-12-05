"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { ytThumb } from "@/data/youtube";

/**
 * Lightweight YouTube player: shows the thumbnail and only loads the heavy
 * YouTube iframe after the visitor taps play (keeps Core Web Vitals fast).
 */
export default function YouTubeLite({ id, title, priority = false }: { id: string; title: string; priority?: boolean }) {
  const [play, setPlay] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-black/10 bg-black shadow-lg shadow-teal-900/10">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={ytThumb(id, "hq")}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            priority={priority}
            unoptimized
            className="object-cover opacity-95 transition group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-hidden />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110">
            <Play className="h-7 w-7 translate-x-0.5 fill-white" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
