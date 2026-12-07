import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("west-delhi")!;
const title = 'Sexologist for West Delhi Patients (Rajouri Garden, Janakpuri) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for West Delhi (Rajouri Garden, Janakpuri, Punjabi Bagh, Tilak Nagar): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-west-delhi" },
  openGraph: { title, description, url: "/sexologist-in-west-delhi", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
