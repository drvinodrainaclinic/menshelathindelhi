import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { HOME_FAQS } from "@/data/faqs";
import Breadcrumbs from "@/components/Breadcrumbs";
import Image from "next/image";

export const metadata = {
  title: "FAQs – HIV, PEP & Sexual Health Treatment in Delhi",
  description:
    "Answers on confidentiality, PEP within 72 hours, PrEP, STI testing, ED/PE treatment and online consultation at Dr. Vinod Raina Clinic.",
  alternates: { canonical: "/faqs" },
  openGraph: {
    title: "FAQs – HIV, PEP & Sexual Health Treatment in Delhi | Dr. Vinod Raina Clinic",
    description:
      "Answers on confidentiality, PEP within 72 hours, PrEP, STI testing, ED/PE treatment and online consultation at Dr. Vinod Raina Clinic.",
    url: "/faqs",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

export default function FAQsPage() {
  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "FAQs" }]} />
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Frequently Asked Questions — HIV, PEP &amp; Sexual Health</h1>
      <p className="text-foreground/80 mb-6 max-w-prose">Quick answers to common questions about appointments, privacy, HIV treatment, prevention, and sexual wellness.</p>
      <div className="rounded-xl overflow-hidden border border-black/10 mb-8 relative h-40 sm:h-60">
        <Image
          src="/images/banner-faqs.svg"
          alt="Frequently asked questions about HIV, PEP and sexual health treatment in Delhi"
          fill
          sizes="(max-width: 640px) 100vw, 1200px"
          className="object-cover"
        />
      </div>
      <FAQ items={HOME_FAQS} title="Appointments, privacy & treatment" />
      <CTASection title="Still have a question?" subtitle="Ask the doctor privately on WhatsApp or book a confidential consultation." />
    </div>
  );
}
