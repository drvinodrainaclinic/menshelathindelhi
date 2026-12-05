import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import { getAllTreatments } from "@/lib/treatment-actions";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "All Treatments: Sexual Wellness, Mental Health & STI/STD Care",
  description:
    "Explore 35+ confidential treatments at Dr. Vinod Raina Clinic in Saket, New Delhi: Sexual Wellness, Mental Health, and STI/STD & HIV care.",
  alternates: { canonical: "/treatments" },
  openGraph: {
    title: "All Treatments | Dr. Vinod Raina Clinic Delhi",
    description:
      "Confidential Sexual Wellness, Mental Health, and STI/STD & HIV treatments in New Delhi and online.",
    url: absoluteUrl("/treatments"),
    type: "website",
  },
};

const CATEGORIES = ["Sexual Wellness", "Mental Health", "STI & STD"] as const;

export default async function TreatmentsDirectoryPage() {
  const all = await getAllTreatments();

  return (
    <div className="container-page section space-y-12">
      <div>
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Treatments" }]} />
        <span className="badge">Complete Care Directory</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">
          Sexual Wellness, Mental Health &amp; STI/STD Treatments
        </h1>
        <p className="mt-3 text-foreground/80 max-w-2xl">
          Evidence-based, confidential care at Dr. Vinod Raina Clinic in Saket, New Delhi and via private online consultations.
        </p>
      </div>

      {CATEGORIES.map((category) => {
        const list = all.filter((t) => t.category === category);
        if (!list.length) return null;
        return (
          <section key={category} className="space-y-4">
            <h2 className="text-2xl font-semibold border-b border-black/10 dark:border-white/10 pb-2">
              {category} ({list.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <Link
                  key={t.slug}
                  href={`/treatments/${t.slug}`}
                  className="card hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-medium text-[var(--brand)]">{t.category}</span>
                    <h3 className="font-semibold text-lg mt-1">{t.title}</h3>
                    <p className="text-sm text-foreground/75 mt-2 line-clamp-3">{t.hero_summary}</p>
                  </div>
                  <span className="text-xs font-medium text-[var(--brand)] mt-4 inline-block">
                    View Treatment →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <CTASection />
    </div>
  );
}
