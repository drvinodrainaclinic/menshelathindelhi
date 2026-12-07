import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("south-west-delhi")!;
const title = 'Sexologist for South West Delhi Patients (Dwarka, Palam) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for South West Delhi (Dwarka, Palam, Najafgarh, Uttam Nagar): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-south-west-delhi" },
  openGraph: { title, description, url: "/sexologist-in-south-west-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
