import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Video } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import AreaSearch from "@/components/areas/AreaSearch";
import { PINCODE_GROUPS } from "@/data/pincodes";
import { DISTRICT_PAGES } from "@/data/districts";

export const metadata: Metadata = {
  title: { absolute: "Areas We Serve — Delhi NCR Pincodes | Dr. Vinod Raina Clinic, Saket" },
  description:
    "Patients from every Delhi district, Gurgaon, Noida, Ghaziabad and Faridabad consult Dr. Vinod Raina. Find your area or pincode, the metro route to Saket, or consult online.",
  alternates: { canonical: "/areas-we-serve" },
  openGraph: {
    title: "Areas We Serve — Delhi NCR | Dr. Vinod Raina Clinic",
    description: "Find your area or pincode and the route to the Saket clinic, or consult online.",
    url: "/areas-we-serve",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function AreasWeServe() {
  const totalPins = PINCODE_GROUPS.reduce((n, g) => n + g.pincodes.length, 0);
  const totalAreas = PINCODE_GROUPS.reduce((n, g) => n + g.pincodes.reduce((m, p) => m + p.areas.length, 0), 0);
  const delhi = PINCODE_GROUPS.filter((g) => DISTRICT_PAGES.some((d) => d.slug === g.slug));
  const ncr = PINCODE_GROUPS.filter((g) => !DISTRICT_PAGES.some((d) => d.slug === g.slug));

  const Card = ({ slug, name, pins, areas }: { slug: string; name: string; pins: number; areas: string[] }) => (
    <li>
      <Link href={`/sexologist-in-${slug}`} className="card card-link group h-full">
        <h3 className="flex items-center justify-between font-bold group-hover:text-[var(--brand)]">
          {name} <ArrowRight className="h-4 w-4 text-[var(--brand)]" aria-hidden />
        </h3>
        <p className="mt-1 text-xs font-semibold text-[var(--brand)]">{pins} pincodes</p>
        <p className="mt-2 text-sm text-foreground/70 line-clamp-2">{areas.slice(0, 8).join(", ")}…</p>
      </Link>
    </li>
  );

  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Areas we serve" }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <span className="trust-pill text-[var(--brand)]"><MapPin className="h-4 w-4" aria-hidden /> Delhi NCR</span>
          <h1 className="mt-4 text-3xl sm:text-[2.5rem] font-extrabold leading-tight">Areas we serve across Delhi NCR</h1>
          <p className="mt-4 lead">
            Patients from {totalAreas}+ localities in {totalPins} pincodes — every Delhi district plus Gurgaon, Noida, Ghaziabad and
            Faridabad — consult Dr. Vinod Raina at the Saket clinic, opposite Malviya Nagar Metro (Yellow Line), or online.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/appointments" className="btn btn-primary btn-lg">Book appointment</Link>
            <Link href="/appointments/online" className="btn btn-ghost btn-lg bg-white"><Video className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Consult online</Link>
          </div>
        </div>
        <AreaSearch groups={PINCODE_GROUPS} />
      </header>

      <section className="section" aria-labelledby="delhi">
        <h2 id="delhi" className="section-title">Delhi districts</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {delhi.map((g) => (
            <Card key={g.slug} slug={g.slug} name={g.name} pins={g.pincodes.length} areas={g.pincodes.flatMap((p) => p.areas)} />
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="ncr">
        <h2 id="ncr" className="section-title">NCR cities</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ncr.map((g) => (
            <Card key={g.slug} slug={g.slug} name={g.name} pins={g.pincodes.length} areas={g.pincodes.flatMap((p) => p.areas)} />
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="all-pins">
        <h2 id="all-pins" className="text-2xl font-extrabold">All pincodes</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PINCODE_GROUPS.map((g) => (
            <div key={g.slug}>
              <h3 className="font-bold">
                <Link href={`/sexologist-in-${g.slug}`} className="hover:text-[var(--brand)]">{g.name}</Link>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground/70">{g.pincodes.map((p) => p.pin).join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
