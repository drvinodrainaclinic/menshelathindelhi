import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Video, Award, Clock, Phone, MessageCircle, CalendarCheck } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

const TRUST = [
  { icon: Award, label: "20+ years experience" },
  { icon: ShieldCheck, label: "100% confidential" },
  { icon: Video, label: "Online & in-clinic" },
  { icon: Clock, label: "Open 7 days" },
];

export default function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden rounded-3xl border border-black/5 px-5 py-10 sm:px-10 sm:py-14 mb-10 animate-fade-in">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <span className="trust-pill text-[var(--brand)]">
            <ShieldCheck className="h-4 w-4" aria-hidden /> Award-winning sexologist &amp; HIV specialist · Saket
          </span>
          <h1 className="mt-5 text-[2.1rem] sm:text-5xl font-extrabold leading-[1.08]">
            Confidential HIV Treatment &amp; <span className="text-[var(--brand)]">Men&apos;s Sexual Health</span> Clinic in Delhi
          </h1>
          <p className="mt-5 lead max-w-xl">
            Private, judgement-free care from <strong>Dr. Vinod Raina</strong> — HIV/ART, emergency{" "}
            <Link href="/treatments/prep-pep" className="font-semibold text-[var(--brand)] underline-offset-4 hover:underline">PEP within 72 hours</Link>,
            PrEP, STI testing, erectile dysfunction and premature ejaculation. Visit us near Malviya Nagar Metro or consult online from anywhere in India.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/appointments" className="btn btn-primary btn-lg">
              <CalendarCheck className="h-5 w-5" aria-hidden /> Book Confidential Appointment
            </Link>
            <TrackedLink track="call_hero" href={PHONE_TEL} className="btn btn-ghost btn-lg bg-white">
              <Phone className="h-5 w-5 text-[var(--brand)]" aria-hidden /> Call {PHONE_DISPLAY}
            </TrackedLink>
            <TrackedLink
              track="whatsapp_hero"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg sm:hidden"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
            </TrackedLink>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" aria-label="Why patients trust us">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="trust-pill">
                <Icon className="h-4 w-4 text-[var(--brand)]" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <Image
            src="/images/hero-consultation.svg"
            alt="Confidential consultation with an HIV and sexual health specialist at Dr. Vinod Raina Clinic, Saket, New Delhi"
            width={800}
            height={640}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
