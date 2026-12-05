import Link from "next/link";
import { Youtube } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import VideoCard from "@/components/video/VideoCard";
import YouTubeLite from "@/components/video/YouTubeLite";
import { absoluteUrl } from "@/lib/seo";
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  YOUTUBE_CHANNEL_URL,
  YOUTUBE_SUBSCRIBE_URL,
  videosByCategory,
  getVideoBySlug,
} from "@/data/youtube";

export const metadata = {
  title: "HIV, PEP & Sexual Health Videos by Dr. Vinod Raina (Hindi)",
  description:
    "Watch 90+ videos by Dr. Vinod Raina on HIV treatment, PEP within 72 hours, STIs, erectile dysfunction, premature ejaculation and men's health — in simple Hindi.",
  alternates: { canonical: "/vlog" },
  openGraph: {
    title: "HIV, PEP & Sexual Health Videos by Dr. Vinod Raina",
    description:
      "90+ doctor videos on HIV, PEP, STIs, ED, PE and men's health in simple Hindi.",
    url: "/vlog",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function VlogIndexPage() {
  const featured = getVideoBySlug("hiv-exposure-what-is-pep-72-hours-ke-andar") ?? VIDEOS[0];
  const groups = VIDEO_CATEGORIES.map((c) => ({ ...c, videos: videosByCategory(c.id) })).filter((g) => g.videos.length);

  return (
    <div className="container-page section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Videos by Dr. Vinod Raina",
          url: absoluteUrl("/vlog"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: VIDEOS.map((v, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/vlog/${v.slug}`),
              name: v.title,
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Videos" }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <span className="eyebrow"><Youtube className="h-4 w-4" aria-hidden /> Dr. Raina&apos;s video library</span>
          <h1 className="mt-3 text-3xl sm:text-[2.6rem] font-extrabold leading-tight">
            HIV, PEP &amp; Sexual Health Videos in Hindi
          </h1>
          <p className="mt-4 lead">
            {VIDEOS.length}+ videos where Dr. Vinod Raina answers the questions people are too shy to ask — HIV, PEP,
            STIs, erectile dysfunction, premature ejaculation and more, in simple language.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={YOUTUBE_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-lg bg-red-600 text-white hover:bg-red-700">
              <Youtube className="h-5 w-5" aria-hidden /> Subscribe on YouTube
            </a>
            <Link href="/appointments" className="btn btn-ghost btn-lg bg-white">Ask the doctor privately</Link>
          </div>
        </div>
        <div>
          <YouTubeLite id={featured.id} title={featured.title} priority />
          <p className="mt-3 text-sm font-semibold">
            Featured: <Link href={`/vlog/${featured.slug}`} className="text-[var(--brand)] hover:underline underline-offset-4">{featured.title}</Link>
          </p>
        </div>
      </header>

      <nav aria-label="Video topics" className="sticky top-16 z-30 -mx-4 mb-8 overflow-x-auto bg-white/95 px-4 py-3 backdrop-blur">
        <ul className="flex gap-2 whitespace-nowrap">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="trust-pill hover:border-[var(--brand)] hover:text-[var(--brand)]">
                {g.label} <span className="text-foreground/50">{g.videos.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mb-14 scroll-mt-32" aria-labelledby={`h-${g.id}`}>
          <h2 id={`h-${g.id}`} className="text-2xl font-extrabold">{g.label}</h2>
          <p className="mt-1 text-foreground/70">{g.blurb}</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.videos.map((v) => (
              <li key={v.id}><VideoCard video={v} /></li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-sm text-foreground/60">
        More videos on the <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--brand)] underline underline-offset-4">Dr. Vinod Raina YouTube channel</a>.
        Videos are for education only and do not replace a personal consultation.
      </p>

      <CTASection title="Have a question the videos didn't answer?" subtitle="Ask Dr. Raina privately — in clinic in Saket or online from anywhere in India." />
    </div>
  );
}
