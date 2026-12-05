import Image from "next/image";
import { getSettings } from "@/lib/settings";

export const metadata = {
  title: "Contact Dr. Vinod Raina Clinic | Saket, New Delhi",
  description:
    "Contact Dr. Vinod Raina Clinic in Saket, New Delhi (near Malviya Nagar Metro Station) for confidential HIV treatment, PEP/PrEP, and men's sexual health appointments.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold mb-4">Contact Us</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-black/10 dark:border-white/10 p-6">
          <h2 className="font-medium mb-2">Clinic Details</h2>
          <p className="text-foreground/80">
            <strong>{s.clinicName}</strong>
          </p>
          <p className="text-foreground/80 mt-1">Address: {s.address}</p>
          <p className="text-foreground/80 mt-1">
            Phone:{" "}
            <a className="hover:text-[var(--brand)] underline" href={`tel:${s.phone}`}>
              {s.phone}
            </a>
            {s.phoneAlt && s.phoneAlt !== s.phone && (
              <>
                {", "}
                <a className="hover:text-[var(--brand)] underline" href={`tel:${s.phoneAlt}`}>
                  {s.phoneAlt}
                </a>
              </>
            )}
          </p>
          <p className="text-foreground/80 mt-1">
            Email:{" "}
            <a className="hover:text-[var(--brand)] underline" href={`mailto:${s.email}`}>
              {s.email}
            </a>
          </p>
        </div>
        <div className="rounded-lg border border-black/10 dark:border-white/10 p-6">
          <h2 className="font-medium mb-2">Working Hours</h2>
          <p className="text-foreground/80">{s.hours}</p>
          <p className="text-xs text-foreground/60 mt-3">
            Both in-clinic (Saket, New Delhi) and confidential online consultations are available.
          </p>
        </div>
      </div>
      <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden mt-8">
        <div className="relative h-56 sm:h-72">
          <Image src="/images/map.svg" alt="Dr. Vinod Raina Clinic location map in Saket, New Delhi" fill className="object-cover" />
        </div>
      </div>
    </div>
  );
}
