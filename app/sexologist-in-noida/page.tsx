import type { Metadata } from "next";
import CityLanding from "@/components/CityLanding";
import { getCityPage } from "@/data/areas";

const c = getCityPage("noida")!;

export const metadata: Metadata = {
  title: { absolute: c.seoTitle },
  description: c.meta_description,
  alternates: { canonical: "/sexologist-in-noida" },
  openGraph: { title: c.seoTitle, description: c.meta_description, url: "/sexologist-in-noida", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <CityLanding c={c} />;
}
