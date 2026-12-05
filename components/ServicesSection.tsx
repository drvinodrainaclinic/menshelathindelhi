import Link from "next/link";
import { HeartPulse, ShieldCheck, Microscope, ArrowRight } from "lucide-react";

const ITEMS = [
  { href: "/treatments/hiv-treatment", icon: HeartPulse, title: "HIV Treatment", desc: "ART initiation, monitoring, side-effect management and long-term follow-up." },
  { href: "/treatments/prep-pep", icon: ShieldCheck, title: "PrEP & PEP", desc: "Pre-exposure prevention and urgent post-exposure prophylaxis within 72 hours." },
  { href: "/treatments/sti-testing", icon: Microscope, title: "STI Testing & Care", desc: "Confidential screening, accurate diagnosis and guideline-based treatment." },
];

export default function ServicesSection() {
  return (
    <section className="section" aria-labelledby="services-section-title">
      <span className="eyebrow">Services</span>
      <h2 id="services-section-title" className="section-title mt-2">Comprehensive HIV &amp; Sexual Health Care</h2>
      <p className="mt-3 lead max-w-2xl">
        From screening and counselling to PrEP, PEP, and STI testing and treatment, our approach blends clinical excellence with human connection.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {ITEMS.map(({ href, icon: Icon, title, desc }) => (
          <li key={href}>
            <Link href={href} className="card card-link h-full group">
              <span className="icon-tile"><Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="mt-4 font-bold text-lg group-hover:text-[var(--brand)]">{title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
                Learn more <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
