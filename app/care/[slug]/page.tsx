import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { getProgrammaticPageBySlug } from "@/lib/growth-actions";
import { absoluteUrl, buildArticleJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getProgrammaticPageBySlug(slug);
  if (!page) return { title: "Care Guide" };

  const canonical = `/care/${slug}`;
  return {
    title: page.title,
    description: page.meta_description,
    keywords: [page.keyword, `${page.service} Delhi`, `${page.location} clinic`, "Dr. Vinod Raina"],
    alternates: { canonical },
    // Auto-generated treatment × location pages are near-duplicates of each other, which Google
    // treats as doorway pages. Keep them reachable for visitors but out of the index; the
    // in-depth /treatments/* and /sexologist-in-* pages are the ones meant to rank.
    robots: { index: false, follow: true },
    openGraph: {
      title: page.title,
      description: page.meta_description,
      url: absoluteUrl(canonical),
      type: "website",
    },
  };
}

export default async function ProgrammaticCarePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getProgrammaticPageBySlug(slug);
  if (!page) notFound();

  const faqs = Array.isArray(page.faqs) ? page.faqs : [];

  return (
    <div className="container-page section">
      <JsonLd
        data={buildArticleJsonLd({
          title: page.title,
          description: page.meta_description,
          url: absoluteUrl(`/care/${slug}`),
          datePublished: page.created_at,
          dateModified: page.updated_at,
          tags: [page.service, page.location, page.keyword],
        })}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/sexual-treatment-in-delhi", label: "Treatments" },
          { label: `${page.service} in ${page.location}` },
        ]}
      />

      <section className="hero-gradient rounded-2xl border border-black/10 dark:border-white/10 p-6 sm:p-10 mb-10">
        <span className="badge">{page.location}, Delhi NCR</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">
          {page.service} in {page.location}, Delhi
        </h1>
        <p className="mt-3 text-foreground/80 max-w-prose">{page.hero_copy}</p>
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
        dangerouslySetInnerHTML={{ __html: page.html }}
      />

      {faqs.length > 0 && <FAQ items={faqs} />}
    </div>
  );
}
