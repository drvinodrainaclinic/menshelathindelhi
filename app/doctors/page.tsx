import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import VideoSection from "@/components/video/VideoSection";
import { videosByCategory } from "@/data/youtube";
import SocialLinks from "@/components/SocialLinks";
import { SOCIAL_PROFILES } from "@/lib/contact";

export const metadata = {
  title: { absolute: "Dr. Vinod Raina | HIV Doctor & Sexologist in Saket, Delhi" },
  description:
    "Meet Dr. Vinod Raina: 25+ years in HIV medicine and men's sexual health, Seva Ratna Award 2012. Consult in Saket, New Delhi or online.",
  alternates: { canonical: "/doctors" },
  openGraph: {
    title: "Dr. Vinod Raina – HIV Doctor & Sexologist in Saket, Delhi | Dr. Vinod Raina Clinic",
    description:
      "Meet Dr. Vinod Raina: 25+ years in HIV medicine and men's sexual health, Seva Ratna Award 2012. Consult in Saket, New Delhi or online.",
    url: "/doctors",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

const physicianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE_URL}/#doctor`,
  name: "Dr. Vinod Raina",
  url: absoluteUrl("/doctors"),
  image: absoluteUrl("/images/dr-vinod-raina.jpg"),
  medicalSpecialty: ["InfectiousDisease", "Urologic"],
  award: [
    "Dr. B.R. Ambedkar Seva Ratna Award (2012) - Best Sexologist Doctor in Delhi",
    "Best Sexologist in Delhi (2012) - Prime Time Research Media",
  ],
  worksFor: { "@id": `${SITE_URL}/#clinic` },
  sameAs: SOCIAL_PROFILES,
  address: {
    "@type": "PostalAddress",
    streetAddress: "E-34, Ekta Apartment, Saket, opposite Malviya Nagar Metro Station",
    addressLocality: "New Delhi",
    postalCode: "110017",
    addressCountry: "IN",
  },
};

const FOCUS = [
  ["HIV treatment & ART", "/treatments/hiv-treatment"],
  ["PEP within 72 hours & PrEP", "/treatments/prep-pep"],
  ["STI / STD testing & treatment", "/treatments/sti-testing"],
  ["Erectile dysfunction", "/treatments/erectile-dysfunction"],
  ["Premature ejaculation", "/treatments/premature-ejaculation"],
  ["Low libido & performance anxiety", "/treatments/low-libido"],
];

export default function DoctorsPage() {
  return (
    <div className="container-page section">
      <JsonLd data={physicianJsonLd} />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Our Doctor" }]} />
      <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xl shadow-teal-900/10 max-w-md">
          <Image src="/images/dr-vinod-raina-portrait.webp" alt="Dr. Vinod Raina, HIV specialist and sexologist in Saket, New Delhi" width={720} height={900} sizes="(max-width: 1024px) 90vw, 28rem" priority className="h-auto w-full" />
        </div>
        <div>
          <span className="eyebrow">Lead physician</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold">Dr. Vinod Raina — HIV Doctor &amp; Sexologist in Delhi</h1>
          <p className="mt-4 lead">
            Dr. Vinod Raina has been practising for over 25 years in HIV medicine and men&apos;s sexual health, treating thousands
            of patients from Delhi NCR and across India. He is known for clear explanations, fast access to treatment and
            complete discretion.
          </p>
          <ul className="mt-6 grid gap-3">
            <li className="flex gap-3"><Award className="h-5 w-5 shrink-0 text-amber-500" aria-hidden />Dr. B.R. Ambedkar Seva Ratna Award 2012 — Best Sexologist Doctor in Delhi</li>
            <li className="flex gap-3"><Award className="h-5 w-5 shrink-0 text-amber-500" aria-hidden />Best Sexologist in Delhi 2012 — Prime Time Research Media</li>
          </ul>
          <h2 className="mt-8 text-xl font-bold">Areas of focus</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {FOCUS.map(([label, href]) => (
              <li key={href} className="flex gap-2">
                <BadgeCheck className="h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />
                <Link href={href} className="hover:text-[var(--brand)] hover:underline underline-offset-4">{label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointments" className="btn btn-primary btn-lg">Book with Dr. Raina</Link>
            <Link href="/about" className="btn btn-ghost btn-lg">About the clinic</Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-foreground/70">Follow Dr. Raina for daily health tips</p>
          <SocialLinks className="mt-2" />
        </div>
      </section>
      <VideoSection
        eyebrow="In the media"
        title="Dr. Raina on national TV"
        intro="Expert appearances on News18 and News Nation on HIV, sexual health and public-health topics."
        videos={videosByCategory("media").slice(0, 3)}
      />
      <VideoSection
        eyebrow="Patient stories"
        title="Hear from patients"
        videos={videosByCategory("stories")}
      />
      <CTASection />
    </div>
  );
}
