import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("new-delhi")!;
const title = 'Sexologist for New Delhi Patients (Connaught Place, R K Puram) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for New Delhi (Connaught Place, R K Puram, Vasant Kunj, Sarojini Nagar): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-new-delhi" },
  openGraph: { title, description, url: "/sexologist-in-new-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
