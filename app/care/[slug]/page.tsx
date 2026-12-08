import { permanentRedirect } from "next/navigation";

// The old auto-generated /care/<service>-in-<area> pages were thin near-duplicates.
// next.config.ts 301-redirects each one to its in-depth /treatments/* page; this is only a fallback.
const TARGETS: [string, string][] = [
  ["premature-ejaculation-treatment", "/treatments/premature-ejaculation"],
  ["erectile-dysfunction-treatment", "/treatments/erectile-dysfunction"],
  ["hiv-treatment-art", "/treatments/hiv-treatment"],
  ["confidential-sti-testing", "/treatments/sti-testing"],
  ["prep-prevention", "/treatments/prep-pep"],
  ["pep-within-72-hours", "/treatments/prep-pep"],
];

export default async function CareRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hit = TARGETS.find(([prefix]) => slug.startsWith(`${prefix}-in-`));
  permanentRedirect(hit ? hit[1] : "/treatments");
}
