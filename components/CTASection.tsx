import Link from "next/link";
import { CalendarCheck, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export default function CTASection({
  title = "Talk to a specialist today — privately",
  subtitle = "Book in under a minute. Your name, number and concerns stay strictly confidential.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="surface-dark relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12 my-16" aria-labelledby="cta-title">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-amber-400/20" aria-hidden />
      <div className="relative grid gap-6 xl:grid-cols-[1fr_auto] xl:items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-100">
            <ShieldCheck className="h-4 w-4" aria-hidden /> Discreet · Judgement-free · Evidence-based
          </p>
          <h2 id="cta-title" className="mt-3 text-2xl sm:text-3xl font-extrabold">{title}</h2>
          <p className="mt-2 text-white/80 max-w-xl">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>*]:whitespace-nowrap">
          <Link href="/appointments" className="btn btn-white btn-lg">
            <CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment
          </Link>
          <TrackedLink track="call_cta" href={PHONE_TEL} className="btn btn-lg border border-white/40 text-white hover:bg-white/10">
            <Phone className="h-5 w-5" aria-hidden /> {PHONE_DISPLAY}
          </TrackedLink>
          <TrackedLink track="whatsapp_cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
            <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
