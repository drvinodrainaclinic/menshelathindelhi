import Link from "next/link";
import Image from "next/image";
import {
  Siren, ArrowRight, HeartPulse, ShieldCheck, Microscope, Stethoscope, Brain, Lock, Video,
  Hospital, MapPin, Clock, Navigation, Phone, UserRound, ClipboardList, Award,
} from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import {
  PHONE_DISPLAY, PHONE_TEL, PHONE_ALT_DISPLAY, PHONE_ALT_TEL, MAPS_LINK, ADDRESS_SHORT, HOURS_SHORT, whatsappLink,
} from "@/lib/contact";

/* ---------------- Urgent PEP strip (highest-intent search) ---------------- */
export function PepBanner() {
  return (
    <section
      aria-label="Emergency PEP"
      className="mb-14 flex flex-col gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--urgent)] text-white">
          <Siren className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-rose-900">Possible HIV exposure? Start PEP within 72 hours.</h2>
          <p className="text-rose-900/80 text-sm mt-1">
            PEP works best when started as early as possible — ideally within 24 hours. Call now for urgent evaluation.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-3">
        <TrackedLink track="call_pep" href={PHONE_TEL} className="btn btn-urgent">
          <Phone className="h-4 w-4" aria-hidden /> Call for PEP
        </TrackedLink>
        <Link href="/treatments/prep-pep" className="btn btn-ghost bg-white">
          Learn more
        </Link>
      </div>
    </section>
  );
}

/* ---------------- Popular treatments (internal links = SEO juice) ---------------- */
const POPULAR = [
  { slug: "hiv-treatment", title: "HIV Treatment (ART)", desc: "Start and monitor ART, viral load & CD4 tracking.", icon: HeartPulse },
  { slug: "prep-pep", title: "PEP & PrEP", desc: "Emergency PEP within 72 hrs and ongoing PrEP.", icon: ShieldCheck },
  { slug: "sti-testing", title: "STI / STD Testing", desc: "Discreet panels with fast, clear results.", icon: Microscope },
  { slug: "erectile-dysfunction", title: "Erectile Dysfunction", desc: "Root-cause diagnosis and proven ED treatment.", icon: Stethoscope },
  { slug: "premature-ejaculation", title: "Premature Ejaculation", desc: "Medical + behavioural plan that lasts.", icon: Clock },
  { slug: "low-libido", title: "Low Libido", desc: "Hormone, lifestyle and stress evaluation.", icon: HeartPulse },
  { slug: "performance-anxiety", title: "Performance Anxiety", desc: "Rebuild confidence with private counselling.", icon: Brain },
  { slug: "hiv-aids-testing", title: "HIV Testing", desc: "Confidential HIV tests with expert counselling.", icon: Lock },
];

export function PopularTreatments() {
  return (
    <section className="section" aria-labelledby="treatments-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">What we treat</span>
          <h2 id="treatments-title" className="section-title mt-2">HIV &amp; Sexual Health Treatments in Delhi</h2>
          <p className="mt-3 lead max-w-2xl">
            One private clinic for HIV care, infection testing and men&apos;s sexual problems — with 38+ treatment programmes.
          </p>
        </div>
        <Link href="/treatments" className="btn btn-ghost shrink-0">
          All treatments <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {POPULAR.map(({ slug, title, desc, icon: Icon }) => (
          <li key={slug}>
            <Link href={`/treatments/${slug}`} className="card card-link h-full group">
              <span className="icon-tile"><Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-4 font-bold text-lg group-hover:text-[var(--brand)]">{title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-foreground/70">
        Also treating:{" "}
        {[
          ["delayed-ejaculation", "Delayed ejaculation"],
          ["porn-addiction", "Porn addiction"],
          ["herpes", "Herpes"],
          ["syphilis-testing", "Syphilis"],
          ["gonorrhea", "Gonorrhea"],
          ["anxiety", "Anxiety"],
          ["couples-sex-issues", "Couples' sex issues"],
        ].map(([s, l], i, a) => (
          <span key={s}>
            <Link href={`/treatments/${s}`} className="font-medium text-[var(--brand)] hover:underline underline-offset-4">{l}</Link>
            {i < a.length - 1 ? " · " : ""}
          </span>
        ))}
      </p>
    </section>
  );
}

/* ---------------- Why choose us ---------------- */
const WHY = [
  { icon: Lock, title: "Total confidentiality", desc: "One-to-one private consultation. Your details and records stay confidential." },
  { icon: Award, title: "Experienced & awarded", desc: "25+ years in HIV medicine and sexual health; Seva Ratna Award 2012." },
  { icon: ClipboardList, title: "Evidence-based care", desc: "Guideline-aligned treatment — no miracle claims, just proven medicine." },
  { icon: Video, title: "Online across India", desc: "Video or phone consultation with discreet guidance on medicines." },
  { icon: UserRound, title: "Continuity of care", desc: "Your history and plan are tracked at every review — no repeating your story." },
  { icon: Hospital, title: "Easy to reach", desc: "Saket, right opposite Malviya Nagar Metro Station (Yellow Line)." },
];

export function WhyChooseUs() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="rounded-3xl bg-[var(--brand-contrast)] border border-teal-100 px-5 py-10 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Why patients choose us</span>
          <h2 id="why-title" className="section-title mt-2">Discreet care you can trust</h2>
          <p className="mt-3 lead">Talking about sexual health is hard. We make it easy, private and respectful.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="rounded-2xl bg-white p-5 border border-black/5">
              <span className="icon-tile"><Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Consultation options ---------------- */
export function ConsultOptions() {
  return (
    <section className="section" aria-labelledby="options-title">
      <span className="eyebrow">Consultation options</span>
      <h2 id="options-title" className="section-title mt-2">Visit the clinic or consult online</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <span className="icon-tile"><Hospital className="h-6 w-6" aria-hidden /></span>
          <h3 className="mt-4 text-xl font-bold">In-clinic visit — Saket, New Delhi</h3>
          <p className="mt-2 text-foreground/75">Face-to-face examination, on-site sample collection and same-visit treatment plan.</p>
          <ul className="mt-4 space-y-1 text-sm text-foreground/80">
            <li>✓ Physical examination when needed</li>
            <li>✓ Lab tests arranged during your visit</li>
            <li>✓ Opposite Malviya Nagar Metro Station</li>
          </ul>
          <Link href="/appointments/offline" className="btn btn-primary mt-6">Book clinic visit</Link>
        </div>
        <div className="card p-6 sm:p-8">
          <span className="icon-tile"><Video className="h-6 w-6" aria-hidden /></span>
          <h3 className="mt-4 text-xl font-bold">Online video / phone consultation</h3>
          <p className="mt-2 text-foreground/75">Private consultation from home — anywhere in India — with prescriptions and follow-up.</p>
          <ul className="mt-4 space-y-1 text-sm text-foreground/80">
            <li>✓ No waiting room, no travel</li>
            <li>✓ Lab tests at a centre near you</li>
            <li>✓ WhatsApp follow-up support</li>
          </ul>
          <Link href="/appointments/online" className="btn btn-ghost mt-6">Book online consultation</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Location / NAP (local SEO) ---------------- */
export function LocationSection({ address, hours }: { address?: string; hours?: string }) {
  return (
    <section className="section" aria-labelledby="location-title">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">Clinic location</span>
          <h2 id="location-title" className="section-title mt-2">Sexologist &amp; HIV clinic near Malviya Nagar Metro, Saket</h2>
          <p className="mt-3 lead">Serving South Delhi, Saket, Malviya Nagar, Hauz Khas, Green Park, Vasant Kunj, Gurgaon and all of Delhi NCR.</p>
          <dl className="mt-6 grid gap-4">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />
              <div><dt className="font-semibold">Address</dt><dd className="text-foreground/75">{address || ADDRESS_SHORT}</dd></div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />
              <div><dt className="font-semibold">Hours</dt><dd className="text-foreground/75">{hours || HOURS_SHORT}</dd></div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd className="text-foreground/75">
                  <TrackedLink track="call_location" href={PHONE_TEL} className="hover:text-[var(--brand)]">{PHONE_DISPLAY}</TrackedLink>
                  {" · "}
                  <TrackedLink track="call_location_alt" href={PHONE_ALT_TEL} className="hover:text-[var(--brand)]">{PHONE_ALT_DISPLAY}</TrackedLink>
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <Navigation className="h-4 w-4" aria-hidden /> Get directions
            </a>
            <TrackedLink track="whatsapp_location" href={whatsappLink("Hello, please share the clinic location.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Get location on WhatsApp
            </TrackedLink>
          </div>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl border border-black/5 shadow-lg shadow-teal-900/5" aria-label="Open clinic location in Google Maps">
          <Image
            src="/images/clinic-location.svg"
            alt="Map: Dr. Vinod Raina Clinic, E-34 Ekta Apartment, Saket, near Malviya Nagar Metro Station, New Delhi"
            width={800}
            height={500}
            className="h-auto w-full"
          />
        </a>
      </div>
    </section>
  );
}
