import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { buildFaqJsonLd } from "@/lib/seo";

export type FAQItem = {
  q: string;
  a: string;
};

const DEFAULT_FAQS: FAQItem[] = [
  {
    q: "Is my appointment at Dr. Vinod Raina Clinic confidential?",
    a: "Yes. Every consultation—both in-clinic in Saket, New Delhi and online—follows strict medical privacy and confidentiality standards to protect your identity and records.",
  },
  {
    q: "Do you offer emergency PEP within 72 hours and ongoing PrEP in Delhi?",
    a: "Yes. We provide urgent Post-Exposure Prophylaxis (PEP) evaluation and initiation ideally within 72 hours of potential exposure, as well as Pre-Exposure Prophylaxis (PrEP) screening and follow-up.",
  },
  {
    q: "What sexual health and HIV treatments are available?",
    a: "We offer evidence-based HIV/ART management, confidential STI/STD testing and treatment, and care for Erectile Dysfunction (ED), Premature Ejaculation (PE), low libido, and performance anxiety.",
  },
  {
    q: "Can I book an online or in-clinic appointment?",
    a: "Yes. You can book an online video/phone consultation or an in-clinic visit near Malviya Nagar Metro Station, Saket, New Delhi using our appointment form, and our team will confirm your slot.",
  },
];

export default function FAQ({
  items = DEFAULT_FAQS,
  title = "Frequently Asked Questions",
}: {
  items?: FAQItem[];
  title?: string;
}) {
  return (
    <section className="my-16" aria-labelledby="faq-title">
      <JsonLd data={buildFaqJsonLd(items)} />
      <span className="eyebrow">FAQs</span>
      <h2 id="faq-title" className="section-title mt-2 mb-6">{title}</h2>
      <div className="grid gap-3">
        {items.map((it, i) => (
          <details
            key={i}
            className="group rounded-2xl border border-black/10 bg-white px-5 py-4 open:border-[color-mix(in_oklab,var(--brand)_35%,transparent)] open:bg-[var(--brand-contrast)] transition-colors"
            {...(i === 0 ? { open: true } : {})}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              <h3 className="text-base">{it.q}</h3>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--brand)] transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 text-foreground/80 leading-relaxed">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
