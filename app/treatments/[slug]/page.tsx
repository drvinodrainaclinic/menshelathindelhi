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
    title: `${treatment.title} in Delhi`,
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
      type: "website",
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
          datePublished: treatment.updated_at || "2026-01-01",
          dateModified: treatment.updated_at || new Date().toISOString(),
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

      <section className="hero-gradient rounded-2xl border border-black/10 dark:border-white/10 p-6 sm:p-10 mb-10">
        <span className="badge">{treatment.category}</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">{treatment.title}</h1>
        <p className="mt-3 text-foreground/80 max-w-prose">{treatment.hero_summary}</p>
        {treatment.highlights.length > 0 && (
          <ul className="mt-4 grid gap-2 text-sm text-foreground/80">
            {treatment.highlights.map((h, i) => (
              <li key={i}>• {h}</li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/appointments" className="btn btn-primary">
            Book Confidential Appointment
          </Link>
          <Link href="/appointments/online" className="btn btn-ghost">
            Online Consultation
          </Link>
        </div>
      </section>

      <article
        className="prose prose-slate max-w-none mb-12"
        dangerouslySetInnerHTML={{ __html: treatment.html }}
      />

      {treatment.faqs.length > 0 && <FAQ items={treatment.faqs} />}

      {related.length > 0 && (
        <section className="my-12">
          <h2 className="text-2xl font-semibold mb-4">Related {treatment.category} Care</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/treatments/${r.slug}`}
                className="card hover:shadow-sm transition"
              >
                <p className="font-medium">{r.title}</p>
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
