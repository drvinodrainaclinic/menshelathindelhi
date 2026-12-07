import type { Metadata } from "next";
import DistrictLanding from "@/components/areas/DistrictLanding";
import { getDistrictPage } from "@/data/districts";

const d = getDistrictPage("shahdara")!;
const title = 'Sexologist for Shahdara Patients (Shahdara, Dilshad Garden) | Dr. Vinod Raina';
const description = 'Sexologist & HIV specialist for Shahdara (Shahdara, Dilshad Garden, Vivek Vihar, Krishna Nagar): Dr. Vinod Raina, 25+ yrs. Metro route to Malviya Nagar, all areas & pincodes, ED, PE, STD, HIV care & online consult.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sexologist-in-shahdara" },
  openGraph: { title, description, url: "/sexologist-in-shahdara", type: "website", images: ["/og-image.jpg"] },
};

export default function Page() {
  return <DistrictLanding d={d} />;
}
