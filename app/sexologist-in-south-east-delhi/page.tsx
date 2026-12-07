import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("south-east-delhi")!;
const title = 'Sexologist near Greater Kailash, Kalkaji | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for South East Delhi (Greater Kailash, Kalkaji, Lajpat Nagar, Nehru Place): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-south-east-delhi" },
  openGraph: { title, description, url: "/sexologist-in-south-east-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
