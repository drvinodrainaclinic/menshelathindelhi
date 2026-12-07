import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("north-west-delhi")!;
const title = 'Sexologist for North West Delhi Patients (Rohini, Pitampura) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for North West Delhi (Rohini, Pitampura, Prashant Vihar, Mangolpuri): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-north-west-delhi" },
  openGraph: { title, description, url: "/sexologist-in-north-west-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
