import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Award } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";
import { getSettings } from "@/lib/settings";

const TREATMENT_LINKS = [
  ["/treatments/hiv-treatment", "HIV Treatment in Delhi"],
  ["/treatments/prep-pep", "PEP & PrEP in Delhi"],
  ["/treatments/sti-testing", "STI / STD Testing"],
  ["/treatments/hiv-aids-testing", "HIV Testing"],
  ["/treatments/erectile-dysfunction", "Erectile Dysfunction"],
  ["/treatments/premature-ejaculation", "Premature Ejaculation"],
  ["/treatments/low-libido", "Low Libido"],
  ["/treatments/performance-anxiety", "Performance Anxiety"],
];

const AREA_LINKS = [
  ["/sexologist-in-gurgaon", "Gurgaon"],
  ["/sexologist-in-noida", "Noida"],
  ["/sexologist-in-faridabad", "Faridabad"],
  ["/sexologist-in-ghaziabad", "Ghaziabad"],
];

const CLINIC_LINKS = [
  ["/about", "About Dr. Vinod Raina"],
  ["/sexual-treatment-in-delhi", "Sexual Treatment in Delhi"],
  ["/services", "Services"],
  ["/treatments", "All Treatments"],
  ["/resources", "Health Blog"],
  ["/vlog", "Doctor Videos"],
  ["/sawal-jawab", "Sawal-Jawab (Q&A)"],
  ["/sexologist-near-me", "Sexologist Near Me"],
  ["/areas-we-serve", "Areas We Serve"],
  ["/testimonials", "Patient Stories"],
  ["/faqs", "FAQs"],
  ["/contact", "Contact & Directions"],
  ["/appointments", "Book Appointment"],
];

export default async function Footer() {
  const s = await getSettings();
  const phones = [s.phone, s.phoneAlt].filter((p, i, a) => p && a.indexOf(p) === i);

  return (
    <footer className="mt-16 bg-[var(--ink)] text-white/80">
      <div className="container-page grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold text-white">
            <Image src="/logo-mark.svg" alt="" width={40} height={40} className="h-10 w-10" />
            {s.clinicName}
          </p>
          <p className="mt-3 leading-relaxed">
            Confidential HIV treatment, PEP/PrEP, STI testing and men&apos;s sexual health care in Saket, New Delhi — in clinic and online across India.
          </p>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-white/60">Follow Dr. Raina</p>
          <SocialLinks variant="dark" className="mt-2" />
          <ul className="mt-5 space-y-2">
            <li className="flex gap-2"><Award className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden />Dr. B.R. Ambedkar Seva Ratna Award 2012 — Best Sexologist Doctor in Delhi</li>
            <li className="flex gap-2"><Award className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden />Best Sexologist in Delhi 2012 — Prime Time Research Media</li>
          </ul>
        </div>

        <nav aria-label="Popular treatments">
          <p className="font-bold text-white">Popular treatments</p>
          <ul className="mt-3 space-y-2">
            {TREATMENT_LINKS.map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Clinic">
          <p className="font-bold text-white">Clinic</p>
          <ul className="mt-3 space-y-2">
            {CLINIC_LINKS.map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-bold text-white">Visit or call</p>
          <address className="mt-3 not-italic space-y-3">
            <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-teal-300" aria-hidden />{s.address}</p>
            <p className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 mt-0.5 text-teal-300" aria-hidden />
              <span>
                {phones.map((p, i) => (
                  <span key={p}>
                    <a className="hover:text-white" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>
                    {i < phones.length - 1 ? ", " : ""}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-teal-300" aria-hidden /><a className="hover:text-white break-all" href={`mailto:${s.email}`}>{s.email}</a></p>
            <p className="flex gap-2"><Clock className="h-4 w-4 shrink-0 mt-0.5 text-teal-300" aria-hidden />{s.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Dr. Vinod Raina Clinic, Saket, New Delhi. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
        <nav aria-label="Patients from" className="container-page pb-3 text-xs text-white/60">
          Patients from:{" "}
          {AREA_LINKS.map(([href, label], i) => (
            <span key={href}>
              <Link href={href} className="hover:text-white">Sexologist for {label}</Link>
              {i < AREA_LINKS.length - 1 ? " · " : ""}
            </span>
          ))}
          {" · "}
          <Link href="/areas-we-serve" className="hover:text-white">All Delhi districts &amp; pincodes</Link>
        </nav>
        <p className="container-page pb-6 text-[11px] leading-relaxed text-white/45">
          Medical disclaimer: Information on this website is for general education and does not replace a personal consultation with a qualified doctor.
        </p>
      </div>
    </footer>
  );
}
