import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("north-east-delhi")!;
const title = 'Sexologist for North East Delhi Patients (Yamuna Vihar, Seelampur) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for North East Delhi (Yamuna Vihar, Seelampur, Karawal Nagar, Gokulpuri): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-north-east-delhi" },
  openGraph: { title, description, url: "/sexologist-in-north-east-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
