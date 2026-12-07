import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("north-delhi")!;
const title = 'Sexologist for North Delhi Patients (Model Town, GTB Nagar) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for North Delhi (Model Town, GTB Nagar, Kamla Nagar, Burari): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-north-delhi" },
  openGraph: { title, description, url: "/sexologist-in-north-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
