import type { Metadata } from "next";
import CityLanding from "@/components/CityLanding";
import { getCityPage } from "@/data/areas";

const c = getCityPage("ghaziabad")!;

export const metadata: Metadata = {
  title: { absolute: c.seoTitle },
  description: c.meta_description,
  alternates: { canonical: "/sexologist-in-ghaziabad" },
  openGraph: { title: c.seoTitle, description: c.meta_description, url: "/sexologist-in-ghaziabad", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <CityLanding c={c} />;
}
