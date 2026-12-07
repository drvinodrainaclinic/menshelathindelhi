import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("central-delhi")!;
const title = 'Sexologist for Central Delhi Patients (Karol Bagh, Daryaganj) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for Central Delhi (Karol Bagh, Daryaganj, Paharganj, Civil Lines): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-central-delhi" },
  openGraph: { title, description, url: "/sexologist-in-central-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
