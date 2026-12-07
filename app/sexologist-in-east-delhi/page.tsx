import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("east-delhi")!;
const title = 'Sexologist for East Delhi Patients (Laxmi Nagar, Mayur Vihar) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for East Delhi (Laxmi Nagar, Mayur Vihar, Preet Vihar, Patparganj): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-east-delhi" },
  openGraph: { title, description, url: "/sexologist-in-east-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
