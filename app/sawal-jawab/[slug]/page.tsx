import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, ArrowRight, Phone, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import VideoSection from "@/components/video/VideoSection";
import { QUESTIONS, getQuestion } from "@/data/questions";
import { TREATMENTS_CATALOG } from "@/data/treatments";
import { VIDEOS } from "@/data/youtube";
import { absoluteUrl, buildArticleJsonLd } from "@/lib/seo";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const q = getQuestion(slug);
  if (!q) return { title: "Sawal-Jawab" };
  return {
    title: { absolute: q.seoTitle },
    description: q.meta_description,
    alternates: { canonical: `/sawal-jawab/${q.slug}` },
    openGraph: {
      title: q.question,
      description: q.meta_description,
      url: `/sawal-jawab/${q.slug}`,
      type: "article",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function QuestionPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = getQuestion(slug);
  if (!q) notFound();

  const treatments = q.treatments
    .map((s) => TREATMENTS_CATALOG.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const videos = q.videoIds.map((id) => VIDEOS.find((v) => v.id === id)).filter((v): v is NonNullable<typeof v> => Boolean(v));
  const more = QUESTIONS.filter((x) => x.slug !== q.slug && (x.topic === q.topic || x.treatments.some((t) => q.treatments.includes(t)))).slice(0, 4);
  const reviewed = new Date(q.updated + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="container-page section">
      <JsonLd
        data={buildArticleJsonLd({
          title: q.question,
          description: q.meta_description,
          url: absoluteUrl(`/sawal-jawab/${q.slug}`),
          datePublished: q.updated,
          dateModified: q.updated,
          tags: q.searches,
        })}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/sawal-jawab", label: "Sawal-Jawab" }, { label: q.question }]} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <span className="trust-pill text-[var(--brand)]">{q.topic}</span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight">{q.question}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-foreground/70">
            <ShieldCheck className="h-4 w-4 text-[var(--brand)]" aria-hidden />
            Medically reviewed by{" "}
            <Link href="/doctors" className="font-semibold text-[var(--ink)] hover:underline underline-offset-4">Dr. Vinod Raina</Link>
            <span>· {reviewed}</span>
          </p>

          <article className="prose prose-slate max-w-none mt-6">
            <div className="answer-box"><p><strong>Seedha jawab:</strong> {q.shortAnswer}</p></div>
            <div dangerouslySetInnerHTML={{ __html: q.html }} />
          </article>

          {treatments.length > 0 && (
            <div className="mt-10 rounded-2xl border border-teal-100 bg-[var(--brand-contrast)] p-5">
              <h2 className="font-bold">Clinic me iska ilaj</h2>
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
        </div>

        <aside className="h-fit rounded-3xl border border-black/10 bg-white p-6 shadow-lg shadow-teal-900/5 lg:sticky lg:top-24">
          <p className="eyebrow">Gopniya salah</p>
          <p className="mt-2 text-xl font-extrabold">Dr. Vinod Raina se baat karein</p>
          <p className="mt-2 text-sm text-foreground/70">25+ saal ka anubhav · Saket clinic ya online · poori tarah private</p>
          <div className="mt-5 grid gap-2">
            <Link href="/appointments" className="btn btn-primary">Appointment book karein</Link>
            <TrackedLink track={`call_qa_${q.slug}`} href={PHONE_TEL} className="btn btn-ghost">
              <Phone className="h-4 w-4 text-[var(--brand)]" aria-hidden /> {PHONE_DISPLAY}
            </TrackedLink>
            <TrackedLink track={`whatsapp_qa_${q.slug}`} href={whatsappLink(`Namaste Doctor, mera sawal: ${q.question}`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </TrackedLink>
          </div>
        </aside>
      </div>

      {q.faqs.length > 0 && <FAQ items={q.faqs} title="Aur sawal" />}

      <VideoSection eyebrow="Video" title="Dr. Raina se is vishay par video dekhein" videos={videos} />

      {more.length > 0 && (
        <section className="section" aria-labelledby="more-q">
          <h2 id="more-q" className="text-2xl font-extrabold">Ye sawal bhi padhein</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/sawal-jawab/${m.slug}`} className="card card-link h-full font-bold hover:text-[var(--brand)]">
                  {m.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTASection />
    </div>
  );
}
