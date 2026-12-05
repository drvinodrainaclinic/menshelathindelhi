import Link from "next/link";
import { ArrowRight, Youtube } from "lucide-react";
import VideoCard from "@/components/video/VideoCard";
import { type Video, YOUTUBE_SUBSCRIBE_URL } from "@/data/youtube";

export default function VideoSection({
  videos,
  eyebrow = "Watch & learn",
  title,
  intro,
  showAllLink = true,
}: {
  videos: Video[];
  eyebrow?: string;
  title: string;
  intro?: string;
  showAllLink?: boolean;
}) {
  if (!videos.length) return null;
  return (
    <section className="section" aria-label={title}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow"><Youtube className="h-4 w-4" aria-hidden /> {eyebrow}</span>
          <h2 className="section-title mt-2">{title}</h2>
          {intro && <p className="mt-3 lead max-w-2xl">{intro}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {showAllLink && (
            <Link href="/vlog" className="btn btn-ghost">
              All videos <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
          <a href={YOUTUBE_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn bg-red-600 text-white hover:bg-red-700">
            <Youtube className="h-4 w-4" aria-hidden /> Subscribe
          </a>
        </div>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <li key={v.id}><VideoCard video={v} /></li>
        ))}
      </ul>
    </section>
  );
}
