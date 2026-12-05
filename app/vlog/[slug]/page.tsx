import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Youtube, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import VideoCard from "@/components/video/VideoCard";
import YouTubeLite from "@/components/video/YouTubeLite";
import { TREATMENTS_CATALOG } from "@/data/treatments";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  YOUTUBE_SUBSCRIBE_URL,
  formatDuration,
  getVideoBySlug,
  isoDuration,
  ytThumb,
} from "@/data/youtube";

export async function generateStaticParams() {
  return VIDEOS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVideoBySlug(slug);
  if (!v) return { title: "Video" };
  return {
    title: `${v.title} | Video`,
    description: `${v.summary} Explained by Dr. Vinod Raina, HIV specialist & sexologist in Delhi.`.slice(0, 160),
    alternates: { canonical: `/vlog/${v.slug}` },
    openGraph: {
      title: v.title,
      description: v.summary,
      url: `/vlog/${v.slug}`,
      type: "video.other",
      images: [{ url: ytThumb(v.id, "hq"), width: 480, height: 360 }],
      videos: [{ url: `https://www.youtube.com/embed/${v.id}` }],
    },
  };
}

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVideoBySlug(slug);
  if (!v) notFound();

  const cat = VIDEO_CATEGORIES.find((c) => c.id === v.category);
  const treatments = v.treatments
    .map((s) => TREATMENTS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const related = VIDEOS.filter((x) => x.id !== v.id && (x.category === v.category || x.treatments.some((t) => v.treatments.includes(t))))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="container-page section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: v.title,
          description: v.summary,
          thumbnailUrl: [ytThumb(v.id, "hq"), ytThumb(v.id, "maxres")],
          uploadDate: `${v.date}T00:00:00+05:30`,
          duration: isoDuration(v.seconds),
          embedUrl: `https://www.youtube.com/embed/${v.id}`,
          url: absoluteUrl(`/vlog/${v.slug}`),
          inLanguage: "hi-IN",
          author: { "@type": "Physician", "@id": `${SITE_URL}/#doctor`, name: "Dr. Vinod Raina" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE_URL}/#clinic`, name: "Dr. Vinod Raina Clinic" },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/vlog", label: "Videos" }, { label: v.title }]} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article>
          <YouTubeLite id={v.id} title={v.title} priority />
          {cat && <p className="mt-6 eyebrow">{cat.label}</p>}
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">{v.title}</h1>
          <p className="mt-3 flex flex-wrap gap-4 text-sm text-foreground/65">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden />{fmtDate(v.date)}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden />{formatDuration(v.seconds)} min</span>
            <span>By Dr. Vinod Raina</span>
          </p>
          <h2 className="mt-6 text-lg font-bold">About this video</h2>
          <p className="mt-2 lead">{v.summary}</p>
          <p className="mt-4 text-sm text-foreground/60">
            This video is for general education. Every person is different — please consult a doctor before starting or changing any treatment.
          </p>

          {treatments.length > 0 && (
            <div className="mt-8 rounded-2xl border border-teal-100 bg-[var(--brand-contrast)] p-5">
              <h2 className="font-bold">Related treatment at the clinic</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {treatments.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}`} className="trust-pill hover:border-[var(--brand)] hover:text-[var(--brand)]">
                      {t.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <aside className="h-fit rounded-3xl border border-black/10 bg-white p-6 shadow-lg shadow-teal-900/5 lg:sticky lg:top-24">
          <p className="eyebrow">Private consultation</p>
          <p className="mt-2 text-xl font-extrabold">Talk to Dr. Vinod Raina</p>
          <p className="mt-2 text-sm text-foreground/70">Get personal advice on this topic — confidentially, in clinic or online.</p>
          <div className="mt-5 grid gap-2">
            <Link href="/appointments" className="btn btn-primary">Book Appointment</Link>
            <a href={YOUTUBE_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn bg-red-600 text-white hover:bg-red-700">
              <Youtube className="h-4 w-4" aria-hidden /> Subscribe
            </a>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-videos">
          <h2 id="related-videos" className="text-2xl font-extrabold">Related videos</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}><VideoCard video={r} /></li>
            ))}
          </ul>
        </section>
      )}

      <CTASection />
    </div>
  );
}
