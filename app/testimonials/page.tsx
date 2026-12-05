import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import YouTubeLite from "@/components/video/YouTubeLite";
import VideoCard from "@/components/video/VideoCard";
import { videosByCategory, YOUTUBE_CHANNEL_URL } from "@/data/youtube";

export const metadata = {
  title: "Patient Experiences – Real Video Stories",
  description:
    "Real patients share their HIV and sexual health treatment experience with Dr. Vinod Raina, Saket, New Delhi. Watch their video stories.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Patient Experiences | Dr. Vinod Raina Clinic",
    description:
      "Real patients share their HIV and sexual health treatment experience with Dr. Vinod Raina, Saket, New Delhi.",
    url: "/testimonials",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function TestimonialsPage() {
  const [main, ...rest] = videosByCategory("stories");
  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Patient Experiences" }]} />
      <span className="eyebrow">Patient stories</span>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold">Real patients, real experiences</h1>
      <p className="mt-3 lead max-w-2xl">
        Patients who chose to share their story on camera talk about their treatment journey with Dr. Vinod Raina.
        Most of our patients prefer to stay anonymous — and we always respect that.
      </p>

      {main && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <YouTubeLite id={main.id} title={main.title} priority />
          <div>
            <h2 className="text-2xl font-extrabold">{main.title}</h2>
            <p className="mt-3 lead">{main.summary}</p>
            <Link href={`/vlog/${main.slug}`} className="btn btn-ghost mt-5">Video details</Link>
          </div>
        </div>
      )}

      {rest.length > 0 && (
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((v) => (
            <li key={v.id}><VideoCard video={v} /></li>
          ))}
        </ul>
      )}

      <p className="mt-8 text-sm text-foreground/60">
        Watch more on the <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--brand)] underline underline-offset-4">Dr. Vinod Raina YouTube channel</a>.
      </p>
      <CTASection />
    </div>
  );
}
