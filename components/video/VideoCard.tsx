import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { type Video, formatDuration, ytThumb } from "@/data/youtube";

export default function VideoCard({ video, compact = false }: { video: Video; compact?: boolean }) {
  return (
    <Link href={`/vlog/${video.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-900/10">
      <div className="relative aspect-video bg-slate-100">
        <Image
          src={ytThumb(video.id, "mq")}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized
          loading="lazy"
          className="object-cover"
        />
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600/90 text-white opacity-90 shadow-lg transition group-hover:scale-110 group-hover:opacity-100">
          <Play className="h-5 w-5 translate-x-px fill-white" aria-hidden />
        </span>
        <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-1.5 py-0.5 text-xs font-semibold text-white">
          {formatDuration(video.seconds)}
        </span>
      </div>
      <div className={compact ? "p-3" : "p-4"}>
        <h3 className={`font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--brand)] line-clamp-2 ${compact ? "text-sm" : "text-[15px]"}`}>
          {video.title}
        </h3>
        {!compact && <p className="mt-1.5 text-sm text-foreground/70 line-clamp-2">{video.summary}</p>}
      </div>
    </Link>
  );
}
