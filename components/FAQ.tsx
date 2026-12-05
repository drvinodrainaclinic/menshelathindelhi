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

export default function FAQ({ items = DEFAULT_FAQS }: { items?: FAQItem[] }) {
  return (
    <section className="my-16">
      <JsonLd data={buildFaqJsonLd(items)} />
      <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
      <div className="divide-y divide-black/10 dark:divide-white/10 rounded-lg border border-black/10 dark:border-white/10">
        {items.map((it, i) => (
          <details key={i} className="group p-4 open:bg-white/40 open:dark:bg-black/30">
            <summary className="cursor-pointer list-none font-medium flex items-center justify-between">
              {it.q}
              <span className="text-sm text-foreground/60 group-open:rotate-180 transition">⌄</span>
            </summary>
            <p className="mt-2 text-foreground/80">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
