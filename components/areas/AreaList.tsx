import { MapPin } from "lucide-react";
import type { PincodeGroup } from "@/data/pincodes";

/** Pincode → localities list for a district/city (server component, fully crawlable). */
export default function AreaList({ group, title }: { group: PincodeGroup; title?: string }) {
  const total = group.pincodes.reduce((n, p) => n + p.areas.length, 0);
  return (
    <section className="section" aria-labelledby={`areas-${group.slug}`}>
      <span className="eyebrow"><MapPin className="h-4 w-4" aria-hidden /> Areas & pincodes</span>
      <h2 id={`areas-${group.slug}`} className="section-title mt-2">{title ?? `Areas we serve in ${group.name}`}</h2>
      <p className="mt-2 text-foreground/70">
        {group.pincodes.length} pincodes · {total} localities. Patients from all these areas consult Dr. Vinod Raina at the Saket clinic or online.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {group.pincodes.map((p) => (
          <li key={p.pin} className="rounded-2xl border border-black/10 bg-white p-4">
            <p className="text-sm font-extrabold text-[var(--brand)]">{p.pin}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-foreground/80">{p.areas.join(", ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
