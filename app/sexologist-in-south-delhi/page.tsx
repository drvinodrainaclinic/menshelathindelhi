import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("south-delhi")!;
const title = 'Sexologist in South Delhi (Saket, Malviya Nagar) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for South Delhi (Saket, Malviya Nagar, Hauz Khas, Mehrauli): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-south-delhi" },
  openGraph: { title, description, url: "/sexologist-in-south-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
