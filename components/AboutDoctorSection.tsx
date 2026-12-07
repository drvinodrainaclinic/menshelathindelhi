import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, ArrowRight } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";

const POINTS = [
  "25+ years treating HIV, STIs and male sexual health problems",
  "Thousands of patients across Delhi NCR and online across India",
  "Evidence-based, guideline-aligned treatment — no false promises",
  "Strict privacy: no judgement, discreet records",
];

export default function AboutDoctorSection() {
  return (
    <section className="section" aria-labelledby="doctor-title">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xl shadow-teal-900/10">
            <Image
              src="/images/dr-vinod-raina-portrait.webp"
              alt="Dr. Vinod Raina, HIV specialist and sexologist in Saket, New Delhi"
              width={720}
              height={900}
              sizes="(max-width: 1024px) 90vw, 28rem"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 sm:-right-6 rounded-2xl bg-white p-4 shadow-lg border border-black/5 max-w-[15rem]">
            <p className="flex items-center gap-2 text-sm font-bold">
              <Award className="h-5 w-5 text-amber-500" aria-hidden /> Seva Ratna Award 2012
            </p>
            <p className="mt-1 text-xs text-foreground/70">Best Sexologist Doctor in Delhi</p>
          </div>
        </div>

        <div>
          <span className="eyebrow">Meet your doctor</span>
          <h2 id="doctor-title" className="section-title mt-2">Dr. Vinod Raina — HIV Specialist &amp; Sexologist in Delhi</h2>
          <p className="mt-4 lead">
            Dr. Vinod Raina leads a private clinic in Saket focused on HIV treatment, prevention (PEP &amp; PrEP),
            sexually transmitted infections and men&apos;s sexual health. Patients choose him for clear explanations,
            fast access to treatment and complete discretion.
          </p>
          <ul className="mt-6 grid gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" aria-hidden />
                <span className="text-foreground/85">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-ghost">
              Read full profile <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/appointments" className="btn btn-primary">Consult Dr. Raina</Link>
          </div>
          <SocialLinks className="mt-5" />
        </div>
      </div>
    </section>
  );
}
