import { NextResponse } from "next/server";
import { absoluteUrl, CLINIC_NAME, DOCTOR_NAME, SITE_URL } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;

export async function GET() {
  const settings = await getSettings();

  const items = [
    {
      id: "hiv-art-consultation",
      title: "HIV Treatment & ART Consultation (Delhi / Online)",
      description:
        "Confidential antiretroviral therapy (ART) initiation, viral load & CD4 monitoring, and long-term clinical follow-up with Dr. Vinod Raina.",
      link: absoluteUrl("/treatments/hiv-treatment"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "MedicalConsultation",
      areaServed: "Delhi NCR & Online (India)",
    },
    {
      id: "pep-72-hours",
      title: "Emergency PEP (Post-Exposure Prophylaxis) Within 72 Hours",
      description:
        "Urgent HIV post-exposure assessment, baseline screening, and 28-day PEP regimen initiation in Saket, New Delhi.",
      link: absoluteUrl("/treatments/prep-pep"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "UrgentMedicalCare",
      areaServed: "New Delhi / Delhi NCR",
    },
    {
      id: "prep-prevention",
      title: "PrEP (Pre-Exposure Prophylaxis) Evaluation & Follow-Up",
      description:
        "Daily and event-driven PrEP prescribing with kidney function and baseline HIV/STI screening.",
      link: absoluteUrl("/treatments/prep-pep"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "PreventiveCare",
      areaServed: "Delhi NCR & Online (India)",
    },
    {
      id: "confidential-sti-testing",
      title: "Confidential STI / STD Screening & Treatment",
      description:
        "Private, non-judgemental STI/STD testing and guideline-aligned treatment in Saket, South Delhi.",
      link: absoluteUrl("/treatments/sti-testing"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "DiagnosticTesting",
      areaServed: "New Delhi / Delhi NCR",
    },
    {
      id: "erectile-dysfunction-care",
      title: "Erectile Dysfunction (ED) Medical Evaluation & Treatment",
      description:
        "Root-cause evaluation and evidence-based treatment for erectile dysfunction by Dr. Vinod Raina.",
      link: absoluteUrl("/treatments/erectile-dysfunction"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "MedicalConsultation",
      areaServed: "Delhi NCR & Online (India)",
    },
    {
      id: "premature-ejaculation-care",
      title: "Premature Ejaculation (PE) Treatment & Behavioural Plan",
      description:
        "Personalized medical and behavioural strategies for premature ejaculation and performance confidence.",
      link: absoluteUrl("/treatments/premature-ejaculation"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "MedicalConsultation",
      areaServed: "Delhi NCR & Online (India)",
    },
    {
      id: "vip-consultation",
      title: "Priority VIP Private Consultation",
      description:
        "Dedicated, discreet priority consultation with minimal wait time in-clinic or online.",
      link: absoluteUrl("/services/vip-consultation"),
      bookingLink: absoluteUrl("/appointments"),
      availability: "in_stock",
      serviceType: "PriorityConsultation",
      areaServed: "Delhi NCR & Online (India)",
    },
  ];

  return NextResponse.json({
    version: "1.0",
    provider: {
      name: settings.clinicName || CLINIC_NAME,
      physician: DOCTOR_NAME,
      url: SITE_URL,
      phone: settings.phone,
      email: settings.email,
      address: settings.address,
      hours: settings.hours,
    },
    updatedAt: new Date().toISOString(),
    items,
  });
}
