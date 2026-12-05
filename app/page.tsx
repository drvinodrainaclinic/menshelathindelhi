import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FAQ from "@/components/FAQ";
import { HOME_FAQS } from "@/data/faqs";
import CTASection from "@/components/CTASection";
import AboutDoctorSection from "@/components/AboutDoctorSection";
import ProcessSection from "@/components/ProcessSection";
import {
  PepBanner,
  PopularTreatments,
  WhyChooseUs,
  ConsultOptions,
  LocationSection,
} from "@/components/home/HomeSections";
import { getSettings } from "@/lib/settings";
import VideoSection from "@/components/video/VideoSection";
import { VIDEOS } from "@/data/youtube";

const HOME_VIDEO_IDS = ["id00vrGabtE", "tG1s_oFYXcs", "Y-GzugH46yQ", "SKwkSviPBhU", "-HneOBHYr3w", "17-UoELIvUk"];

export const metadata: Metadata = {
  title: {
    absolute: "HIV Specialist & Sexologist in Delhi | Dr. Vinod Raina Clinic, Saket",
  },
  description:
    "Confidential HIV treatment, PEP within 72 hours, PrEP, STI testing and ED/PE treatment by Dr. Vinod Raina (25+ yrs) near Malviya Nagar Metro, Saket, New Delhi. Online consultation available.",
  alternates: { canonical: "/" },
};



export default async function Home() {
  const s = await getSettings();
  return (
    <div className="container-page pt-4 sm:pt-6">
      <Hero />
      <PepBanner />
      <PopularTreatments />
      <AboutDoctorSection />
      <WhyChooseUs />
      <ProcessSection />
      <VideoSection
        title="Dr. Raina explains — in simple Hindi"
        intro="90+ short videos on HIV, PEP, STIs, erectile dysfunction and premature ejaculation. Watch before your visit and come prepared."
        videos={HOME_VIDEO_IDS.map((id) => VIDEOS.find((v) => v.id === id)!).filter(Boolean)}
      />
      <ConsultOptions />
      <LocationSection address={s.address} hours={s.hours} />
      <FAQ items={HOME_FAQS} title="Frequently asked questions" />
      <CTASection />
    </div>
  );
}
