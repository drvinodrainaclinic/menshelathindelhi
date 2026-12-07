import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, TrainFront, Video, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import { LocationSection, PopularTreatments, WhyChooseUs } from "@/components/home/HomeSections";
import { CITY_PAGES, DELHI_AREAS } from "@/data/areas";
import { DISTRICT_PAGES } from "@/data/districts";
import { QUESTIONS } from "@/data/questions";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: { absolute: "Sexologist Near Me in Delhi NCR — Dr. Vinod Raina, Saket (Malviya Nagar Metro)" },
  description:
    "Looking for a sexologist near you in Delhi NCR? Dr. Vinod Raina (25+ yrs) — clinic opposite Malviya Nagar Metro, Saket. Routes from every part of Delhi, Gurgaon, Noida & online consultation.",
  alternates: { canonical: "/sexologist-near-me" },
  openGraph: {
    title: "Sexologist Near Me — Dr. Vinod Raina, Saket, Delhi",
    description: "Clinic opposite Malviya Nagar Metro, routes from all of Delhi NCR, and private online consultation.",
    url: "/sexologist-near-me",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

const FAQS = [
  { q: "Where is the nearest sexologist clinic in South Delhi?", a: "Dr. Vinod Raina Clinic is at E-34, Ekta Apartment, Saket — opposite Malviya Nagar Metro Station on the Yellow Line." },
  { q: "Is there a sexologist near me who is open on Sunday?", a: "Yes. The clinic is open Monday–Saturday 10 AM–7 PM and Sunday 12 PM–3 PM. Please call or book ahead." },
  { q: "What does a sexologist treat?", a: "Erectile dysfunction, premature ejaculation, low libido, nightfall and masturbation worries, porn addiction, STDs (gupt rog), HIV, PEP and PrEP, and related men's health problems." },
  { q: "Can I consult a sexologist online instead?", a: "Yes. Private video or phone consultations are available from anywhere in India." },
  { q: "Will my visit be confidential?", a: "Completely. Consultations are one-to-one and your details and records are kept private." },
];

export default async function SexologistNearMe() {
  const s = await getSettings();
  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Sexologist near me" }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10">
        <span className="trust-pill text-[var(--brand)]"><MapPin className="h-4 w-4" aria-hidden /> Saket · opposite Malviya Nagar Metro</span>
        <h1 className="mt-4 text-3xl sm:text-[2.6rem] font-extrabold leading-tight max-w-3xl">
          Sexologist near me in Delhi NCR — Dr. Vinod Raina
        </h1>
        <p className="mt-4 lead max-w-2xl">
          A private, award-winning sexologist and HIV specialist with 25+ years of experience — easy to reach by Yellow Line metro
          from across Delhi and Gurgaon, with online consultations for everyone else.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/appointments" className="btn btn-primary btn-lg">Book appointment</Link>
          <Link href="/appointments/online" className="btn btn-ghost btn-lg bg-white"><Video className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Consult online</Link>
        </div>
      </header>

      <LocationSection address={s.address} hours={s.hours} />

      <section className="section" aria-labelledby="routes">
        <span className="eyebrow"><TrainFront className="h-4 w-4" aria-hidden /> Routes</span>
        <h2 id="routes" className="section-title mt-2">How to reach from your area in Delhi</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/10">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-slate-50">
              <tr><th className="p-3 font-bold">Area</th><th className="p-3 font-bold">Metro route to Malviya Nagar (Yellow Line)</th></tr>
            </thead>
            <tbody>
              {DELHI_AREAS.map((a) => (
                <tr key={a.area} className="border-t border-black/10 align-top">
                  <td className="p-3 font-semibold">{a.area}</td>
                  <td className="p-3 text-foreground/80">{a.route}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px]">
          Detailed routes, localities and pincodes for every district:{" "}
          {DISTRICT_PAGES.map((d, i) => (
            <span key={d.slug}>
              <Link href={`/sexologist-in-${d.slug}`} className="font-semibold text-[var(--brand)] hover:underline">{d.name}</Link>
              {i < DISTRICT_PAGES.length - 1 ? " · " : ""}
            </span>
          ))}
          {" · "}
          <Link href="/areas-we-serve" className="font-semibold text-[var(--brand)] hover:underline">Find your pincode</Link>
        </p>
        <h3 className="mt-8 text-lg font-bold">Coming from outside Delhi?</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {CITY_PAGES.map((c) => (
            <li key={c.slug}>
              <Link href={`/sexologist-in-${c.slug}`} className="trust-pill hover:text-[var(--brand)]">
                Patients from {c.city} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PopularTreatments />
      <WhyChooseUs />

      <section className="section" aria-labelledby="qa">
        <h2 id="qa" className="text-2xl font-extrabold">Common questions patients ask</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {QUESTIONS.slice(0, 8).map((q) => (
            <li key={q.slug}>
              <Link href={`/sawal-jawab/${q.slug}`} className="card card-link h-full font-semibold hover:text-[var(--brand)]">{q.question}</Link>
            </li>
          ))}
        </ul>
      </section>

      <FAQ items={FAQS} title="Sexologist near me — FAQs" />
      <CTASection />
    </div>
  );
}
