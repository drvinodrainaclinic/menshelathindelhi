import Link from "next/link";
import Image from "next/image";
import { TrainFront, Car, Video, BadgeCheck, MapPin, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import { PopularTreatments } from "@/components/home/HomeSections";
import AreaList from "@/components/areas/AreaList";
import { getPincodeGroup } from "@/data/pincodes";
import { CITY_PAGES, type CityPage } from "@/data/areas";
import { ADDRESS_SHORT, HOURS_SHORT, MAPS_LINK } from "@/lib/contact";

/** Landing page for patients travelling from an NCR city to the Saket clinic. */
export default function CityLanding({ c }: { c: CityPage }) {
  const others = CITY_PAGES.filter((x) => x.slug !== c.slug);
  const group = getPincodeGroup(c.slug);
  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/areas-we-serve", label: "Areas we serve" }, { label: c.city }]} />

      <header className="hero-gradient rounded-3xl border border-black/5 p-6 sm:p-10 mb-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <span className="trust-pill text-[var(--brand)]"><MapPin className="h-4 w-4" aria-hidden /> For patients from {c.city}</span>
          <h1 className="mt-4 text-3xl sm:text-[2.5rem] font-extrabold leading-tight">
            Sexologist for {c.city} patients — Dr. Vinod Raina
          </h1>
          <p className="mt-4 lead">{c.intro}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {c.why.map((w) => (
              <li key={w} className="flex gap-2 text-sm font-medium"><BadgeCheck className="h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />{w}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/appointments" className="btn btn-primary btn-lg">Book appointment</Link>
            <Link href="/appointments/online" className="btn btn-ghost btn-lg bg-white"><Video className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Consult online</Link>
          </div>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl border border-black/5 bg-white" aria-label="Open clinic location in Google Maps">
          <Image src="/images/clinic-location.svg" alt={`Route for patients from ${c.city} to Dr. Vinod Raina Clinic near Malviya Nagar Metro`} width={800} height={500} className="h-auto w-full" />
        </a>
      </header>

      <section className="section" aria-labelledby="route">
        <span className="eyebrow">How to reach</span>
        <h2 id="route" className="section-title mt-2">From {c.city} to the clinic</h2>
        <p className="mt-2 text-foreground/75">Clinic: {ADDRESS_SHORT}. Hours: {HOURS_SHORT}.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {c.metro.map((m) => (
            <div key={m.title} className="card p-5">
              <h3 className="flex items-center gap-2 font-bold"><TrainFront className="h-5 w-5 text-[var(--brand)]" aria-hidden />{m.title}</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-foreground/80">
                {m.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
          ))}
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-bold"><Car className="h-5 w-5 text-[var(--brand)]" aria-hidden />By road</h3>
            <p className="mt-3 text-[15px] text-foreground/80">{c.road}</p>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
              Open in Google Maps <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-bold"><Video className="h-5 w-5 text-[var(--brand)]" aria-hidden />Prefer not to travel?</h3>
            <p className="mt-3 text-[15px] text-foreground/80">
              Start with a private video or phone consultation from {c.city}. Tests can be done at a lab near you; come to the clinic only if an examination is needed.
            </p>
            <Link href="/appointments/online" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
              Book online consultation <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {group && <AreaList group={group} title={`Areas we serve in ${c.city}`} />}

      <PopularTreatments />

      <FAQ items={c.faqs} title={`FAQs for patients from ${c.city}`} />

      <section className="section" aria-labelledby="other-cities">
        <h2 id="other-cities" className="text-xl font-extrabold">Patients also come from</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/sexologist-in-${o.slug}`} className="trust-pill hover:text-[var(--brand)]">{o.city}</Link></li>
          ))}
          <li><Link href="/areas-we-serve" className="trust-pill hover:text-[var(--brand)]">All Delhi districts &amp; pincodes</Link></li>
        </ul>
      </section>

      <CTASection />
    </div>
  );
}
