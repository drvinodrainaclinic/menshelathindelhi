import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { TREATMENTS_CATALOG } from "@/data/treatments";
import { getAllTreatments, getTreatmentBySlug } from "@/lib/treatment-actions";
import { absoluteUrl, buildArticleJsonLd } from "@/lib/seo";
import TrackedLink from "@/components/TrackedLink";
import VideoSection from "@/components/video/VideoSection";
import { videosForTreatment } from "@/data/youtube";
import { questionsForTreatment } from "@/data/questions";
import DoctorAvatar from "@/components/DoctorAvatar";
import { BadgeCheck, Phone, ShieldCheck, Video, Clock, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export const revalidate = 3600;

export async function generateStaticParams() {
  return TREATMENTS_CATALOG.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);
  if (!treatment) return { title: "Treatment" };

  const canonical = `/treatments/${slug}`;
  return {
    title: treatment.seoTitle ? { absolute: treatment.seoTitle } : `${treatment.title} in Delhi`,
    description: treatment.meta_description,
    keywords: [
      treatment.title,
      `${treatment.title} in Delhi`,
      treatment.category,
      "Dr. Vinod Raina Clinic",
      "Saket New Delhi",
    ],
    alternates: { canonical },
    openGraph: {
      title: `${treatment.title} | Dr. Vinod Raina Clinic`,
      description: treatment.meta_description,
      url: absoluteUrl(canonical),
      type: "article",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function DynamicTreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);
  if (!treatment) notFound();

  // Table of contents from <h2 id="..."> headings in the content
  const toc = Array.from(treatment.html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)).map((m) => ({
    id: m[1],
    text: m[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&"),
  }));
  const reviewDate = treatment.source === "seed" ? treatment.updated : treatment.updated_at;
  const reviewedOn = reviewDate
    ? new Date(reviewDate.length === 10 ? reviewDate + "T00:00:00+05:30" : reviewDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const all = await getAllTreatments();
  const related = all
    .filter((t) => t.category === treatment.category && t.slug !== treatment.slug)
    .slice(0, 6);

  return (
    <div className="container-page section">
      <JsonLd
        data={buildArticleJsonLd({
          title: `${treatment.title} | Dr. Vinod Raina Clinic`,
          description: treatment.meta_description,
          url: absoluteUrl(`/treatments/${slug}`),
          datePublished: treatment.updated_at || treatment.updated || "2026-01-01",
          dateModified: treatment.source === "seed" && treatment.updated ? treatment.updated : treatment.updated_at || new Date().toISOString(),
          tags: [treatment.title, treatment.category, "Delhi", "Dr. Vinod Raina"],
        })}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/treatments", label: "Treatments" },
          { label: treatment.title },
        ]}
      />

      <section className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10">
        <span className="trust-pill text-[var(--brand)]">{treatment.category}</span>
        <h1 className="mt-4 text-3xl sm:text-[2.6rem] font-extrabold leading-tight max-w-3xl">
          {treatment.title} in Delhi
        </h1>
        <p className="mt-4 lead max-w-2xl">{treatment.hero_summary}</p>
        {treatment.highlights.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {treatment.highlights.map((h, i) => (
              <li key={i} className="trust-pill">
                <BadgeCheck className="h-4 w-4 text-[var(--brand)]" aria-hidden /> {h}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-foreground/70">
          <DoctorAvatar size={32} />
          <span>
            Medically reviewed by{" "}
            <Link href="/doctors" className="font-semibold text-[var(--ink)] underline-offset-4 hover:underline">
              Dr. Vinod Raina
            </Link>{" "}
            (HIV specialist &amp; sexologist, 25+ years)
          </span>
          {reviewedOn && <span>· Last reviewed {reviewedOn}</span>}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/appointments" className="btn btn-primary btn-lg">
            Book Confidential Appointment
          </Link>
          <TrackedLink track={`call_treatment_${slug}`} href={PHONE_TEL} className="btn btn-ghost btn-lg bg-white">
            <Phone className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Call {PHONE_DISPLAY}
          </TrackedLink>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          {toc.length >= 4 && (
            <nav aria-label="On this page" className="mb-8 rounded-2xl border border-black/10 bg-slate-50 p-5">
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--brand)]">On this page</p>
              <ol className="mt-3 grid gap-1.5 text-[15px] sm:grid-cols-2">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-[var(--ink)]/80 hover:text-[var(--brand)] hover:underline underline-offset-4">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <article
            className="prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: treatment.html }}
          />
        </div>
        <aside className="lg:sticky lg:top-24 h-fit rounded-3xl border border-black/10 bg-white p-6 shadow-lg shadow-teal-900/5">
          <p className="eyebrow">Private consultation</p>
          <p className="mt-2 text-xl font-extrabold">Talk to Dr. Vinod Raina</p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            <li className="flex gap-2"><ShieldCheck className="h-4 w-4 mt-0.5 text-[var(--brand)]" aria-hidden />100% confidential</li>
            <li className="flex gap-2"><Video className="h-4 w-4 mt-0.5 text-[var(--brand)]" aria-hidden />Online or in-clinic (Saket)</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-[var(--brand)]" aria-hidden />Mon–Sat 10–7, Sun 12–3</li>
          </ul>
          <div className="mt-5 grid gap-2">
            <Link href="/appointments" className="btn btn-primary">Book Appointment</Link>
            <TrackedLink track={`whatsapp_treatment_${slug}`} href={whatsappLink(`Hello Doctor, I need help with ${treatment.title}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <MessageCircle className="h-4 w-4" aria-hidden /> Ask on WhatsApp
            </TrackedLink>
          </div>
          <p className="mt-4 text-xs text-foreground/60">This page is for education and does not replace a personal consultation.</p>
        </aside>
      </div>

      <VideoSection
        eyebrow="Video guide"
        title={`Watch Dr. Raina explain ${treatment.title.replace(/ (Treatment|Support|Care)$/i, "")}`}
        videos={videosForTreatment(treatment.slug, 3)}
      />

      {questionsForTreatment(treatment.slug).length > 0 && (
        <section className="section" aria-labelledby="related-qa">
          <span className="eyebrow">Sawal-Jawab</span>
          <h2 id="related-qa" className="section-title mt-2">Patients also ask</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {questionsForTreatment(treatment.slug).map((q) => (
              <li key={q.slug}>
                <Link href={`/sawal-jawab/${q.slug}`} className="card card-link h-full font-semibold hover:text-[var(--brand)]">
                  {q.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {treatment.faqs.length > 0 && <FAQ items={treatment.faqs} />}

      {related.length > 0 && (
        <section className="my-12">
          <h2 className="text-2xl font-semibold mb-4">Related {treatment.category} Care</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/treatments/${r.slug}`}
                className="card card-link"
              >
                <p className="font-bold">{r.title}</p>
                <p className="text-xs text-foreground/70 mt-1 line-clamp-2">{r.hero_summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CTASection />
    </div>
  );
}
