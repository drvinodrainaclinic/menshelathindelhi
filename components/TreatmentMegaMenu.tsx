"use client";

import Link from "next/link";

const sexualWellness = [
  { href: "/treatments/erectile-dysfunction", label: "Erectile Dysfunction (ED)" },
  { href: "/treatments/premature-ejaculation", label: "Premature Ejaculation (PE)" },
  { href: "/treatments/low-libido", label: "Low Libido" },
  { href: "/treatments/performance-anxiety", label: "Performance Anxiety" },
  { href: "/treatments/anorgasmia", label: "Anorgasmia" },
  { href: "/treatments/delayed-ejaculation", label: "Delayed Ejaculation" },
  { href: "/treatments/pain-during-sex", label: "Pain During Sex" },
  { href: "/treatments/vaginismus", label: "Vaginismus" },
  { href: "/treatments/porn-addiction", label: "Porn Addiction" },
  { href: "/treatments/compulsive-masturbation", label: "Compulsive Masturbation" },
  { href: "/treatments/couples-sex-issues", label: "Couple's Sex Issues" },
];

const mentalHealth = [
  { href: "/treatments/anxiety", label: "Anxiety" },
  { href: "/treatments/depression", label: "Depression" },
  { href: "/treatments/stress-burnout", label: "Stress & Burnout" },
  { href: "/treatments/panic-attacks", label: "Panic Attacks" },
  { href: "/treatments/ocd", label: "OCD" },
  { href: "/treatments/adult-adhd", label: "Adult ADHD" },
  { href: "/treatments/sleep-related-issues", label: "Sleep-Related Issues" },
  { href: "/treatments/overthinking", label: "Overthinking" },
  { href: "/treatments/couple-relationship-therapy", label: "Couple Relationship Therapy" },
  { href: "/treatments/trauma", label: "Trauma" },
];

const stiStd = [
  { href: "/treatments/hiv-treatment", label: "HIV Treatment & ART" },
  { href: "/treatments/prep-pep", label: "PrEP / PEP (72 Hours)" },
  { href: "/treatments/sti-testing", label: "STI Testing & Care" },
  { href: "/treatments/chlamydia", label: "Chlamydia Treatment" },
  { href: "/treatments/gonorrhea", label: "Gonorrhoea Treatment" },
  { href: "/treatments/herpes", label: "Herpes Treatment" },
  { href: "/treatments/hepatitis-testing", label: "Hepatitis Testing" },
  { href: "/treatments/hiv-aids-testing", label: "HIV & AIDS Testing" },
  { href: "/treatments/syphilis-testing", label: "Syphilis Testing" },
];

export default function TreatmentMegaMenu() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[min(74rem,96vw)]">
      <div className="p-6 rounded-2xl glass shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
            Confidential Care Directory
          </p>
          <div className="flex items-center gap-3 text-xs font-medium">
            <Link href="/sexual-treatment-in-delhi" className="hover:text-[var(--brand)]">
              Delhi Treatment Hub
            </Link>
            <Link href="/treatments" className="btn btn-primary !py-1.5 !px-3 text-xs">
              Browse All 38+ Treatments →
            </Link>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="font-semibold mb-2 text-sm">Sexual Wellness</p>
            <ul className="grid gap-1 text-xs sm:text-sm">
              {sexualWellness.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="block rounded-md px-2.5 py-1.5 hover:bg-white/60 dark:hover:bg-black/40">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2 text-sm">Mental Health</p>
            <ul className="grid gap-1 text-xs sm:text-sm">
              {mentalHealth.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="block rounded-md px-2.5 py-1.5 hover:bg-white/60 dark:hover:bg-black/40">
                    {i.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/treatments" className="block rounded-md px-2.5 py-1.5 text-[var(--brand)] font-medium">
                  + View all 18 Mental Health pages →
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2 text-sm">STI &amp; STD Care</p>
            <ul className="grid gap-1 text-xs sm:text-sm">
              {stiStd.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="block rounded-md px-2.5 py-1.5 hover:bg-white/60 dark:hover:bg-black/40">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
