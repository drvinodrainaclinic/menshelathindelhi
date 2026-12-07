import Link from "next/link";
import Image from "next/image";
import { TrainFront, Video, MapPin, Lightbulb, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import AreaList from "@/components/areas/AreaList";
import { PopularTreatments } from "@/components/home/HomeSections";
import { DISTRICT_PAGES, type DistrictPage } from "@/data/districts";
import { getPincodeGroup } from "@/data/pincodes";
import { QUESTIONS } from "@/data/questions";
import { ADDRESS_SHORT, HOURS_SHORT, MAPS_LINK } from "@/lib/contact";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

export default function DistrictLanding({ d }: { d: DistrictPage }) {
  const group = getPincodeGroup(d.slug);
  const pins = group?.pincodes.map((p) => p.pin) ?? [];
  const neighbours = DISTRICT_PAGES.filter((x) => x.slug !== d.slug);
  const areaSample = d.headline.join(", ");

  const faqs = [
    {
      q: `Is there a sexologist near ${d.headline[0]} and ${d.headline[1]}?`,
      a: `Yes. Dr. Vinod Raina's clinic is in Saket, opposite Malviya Nagar Metro (Yellow Line). Patients from ${areaSample} and the rest of ${d.name} visit the clinic or consult online.`,
    },
    {
      q: `How do I reach the clinic from ${d.name}?`,
      a: `${d.routes[0].title}: ${d.routes[0].steps.join(" ")}`,
    },
    {
      q: `Which treatments are available for patients from ${d.name}?`,
      a: "Erectile dysfunction, premature ejaculation, low libido, nightfall and masturbation worries, porn addiction, HIV treatment, PEP within 72 hours, PrEP and confidential STD testing and treatment.",
    },
    {
      q: "Can I consult online instead of travelling?",
      a: "Yes. Private video or phone consultations are available; tests can be done at a lab near you.",
    },
  ];

  return (
    <div className="container-page section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `Sexologist for ${d.name} patients`,
          url: absoluteUrl(`/sexologist-in-${d.slug}`),
          about: { "@id": `${SITE_URL}/#clinic` },
          spatialCoverage: { "@type": "AdministrativeArea", name: `${d.name}, Delhi`, ...(pins.length ? { postalCode: pins } : {}) },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/areas-we-serve", label: "Areas we serve" }, { label: d.name }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <span className="trust-pill text-[var(--brand)]"><MapPin className="h-4 w-4" aria-hidden /> {d.name}{pins.length ? ` · ${pins[0]}–${pins[pins.length - 1]}` : ""}</span>
          <h1 className="mt-4 text-3xl sm:text-[2.4rem] font-extrabold leading-tight">
            Sexologist &amp; HIV Specialist for {d.name} — {d.headline.slice(0, 3).join(", ")}
          </h1>
          <p className="mt-4 lead">{d.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/appointments" className="btn btn-primary btn-lg">Book appointment</Link>
            <Link href="/appointments/online" className="btn btn-ghost btn-lg bg-white"><Video className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Consult online</Link>
          </div>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl border border-black/5 bg-white" aria-label="Open clinic location in Google Maps">
          <Image src="/images/clinic-location.svg" alt={`Clinic location for patients from ${d.name} — near Malviya Nagar Metro, Saket`} width={800} height={500} className="h-auto w-full" />
        </a>
      </header>

      <section className="section" aria-labelledby="route">
        <span className="eyebrow"><TrainFront className="h-4 w-4" aria-hidden /> How to reach</span>
        <h2 id="route" className="section-title mt-2">From {d.name} to the clinic</h2>
        <p className="mt-2 text-foreground/75">Clinic: {ADDRESS_SHORT}. Hours: {HOURS_SHORT}.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {d.routes.map((r) => (
            <div key={r.title} className="card p-5">
              <h3 className="flex items-start gap-2 font-bold"><TrainFront className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />{r.title}</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-foreground/80">
                {r.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
          ))}
          <div className="card p-5 bg-[var(--brand-contrast)]">
            <h3 className="flex items-center gap-2 font-bold"><Lightbulb className="h-5 w-5 text-[var(--brand)]" aria-hidden />Tip</h3>
            <p className="mt-3 text-[15px] text-foreground/80">{d.tip}</p>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
              Directions in Google Maps <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {group && <AreaList group={group} />}

      <PopularTreatments />

      <section className="section" aria-labelledby="qa">
        <h2 id="qa" className="text-2xl font-extrabold">Questions patients from {d.name} ask</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {QUESTIONS.slice(0, 6).map((q) => (
            <li key={q.slug}><Link href={`/sawal-jawab/${q.slug}`} className="card card-link h-full font-semibold hover:text-[var(--brand)]">{q.question}</Link></li>
          ))}
        </ul>
      </section>

      <FAQ items={faqs} title={`FAQs — patients from ${d.name}`} />

      <section className="section" aria-labelledby="other">
        <h2 id="other" className="text-xl font-extrabold">Other areas we serve</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {neighbours.map((n) => (
            <li key={n.slug}><Link href={`/sexologist-in-${n.slug}`} className="trust-pill hover:text-[var(--brand)]">{n.name}</Link></li>
          ))}
          {["gurgaon", "noida", "faridabad", "ghaziabad"].map((c) => (
            <li key={c}><Link href={`/sexologist-in-${c}`} className="trust-pill hover:text-[var(--brand)] capitalize">{c}</Link></li>
          ))}
        </ul>
      </section>

      <CTASection />
    </div>
  );
}
