import { redirect, notFound } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getTreatmentBySlug } from "@/lib/treatment-actions";
import TreatmentForm from "@/components/TreatmentForm";

export default async function AdminEditTreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { slug } = await params;
  if (slug === "new") {
    return <TreatmentForm isNew />;
  }

  const treatment = await getTreatmentBySlug(slug);
  if (!treatment) notFound();

  return <TreatmentForm treatment={treatment} />;
}
