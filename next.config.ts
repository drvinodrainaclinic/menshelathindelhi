import type { NextConfig } from "next";

const CARE_SERVICE_TARGETS: [string, string][] = [
  ["premature-ejaculation-treatment", "/treatments/premature-ejaculation"],
  ["erectile-dysfunction-treatment", "/treatments/erectile-dysfunction"],
  ["hiv-treatment-art", "/treatments/hiv-treatment"],
  ["confidential-sti-testing", "/treatments/sti-testing"],
  ["prep-prevention", "/treatments/prep-pep"],
  ["pep-within-72-hours", "/treatments/prep-pep"],
];
const CARE_REDIRECTS = CARE_SERVICE_TARGETS.map(([prefix, destination]) => ({
  source: `/care/${prefix}-in-:area`,
  destination,
  permanent: true,
}));

const nextConfig: NextConfig = {
  async redirects() {
    // Old placeholder vlog URLs (pointed to unrelated videos) -> real video library
    return [
      { source: "/vlog/hiv-treatment-basics-delhi", destination: "/vlog/hiv-treatment-in-delhi-weight-loss-and-cd4-count", permanent: true },
      { source: "/vlog/pep-guidance-within-72-hours", destination: "/vlog/hiv-exposure-what-is-pep-72-hours-ke-andar", permanent: true },
      { source: "/vlog/confidential-sti-testing-delhi-video", destination: "/vlog/how-stds-and-stis-spread-common-types-explained", permanent: true },
      // Auto-generated /care/<service>-in-<area> pages were thin near-duplicates (~100 words each).
      // Each one now 301s to the in-depth treatment page, which carries the full content and ranks.
      ...CARE_REDIRECTS,
      // Old 2-paragraph PEP post → full PEP guide
      { source: "/resources/pep-within-72-hours-delhi", destination: "/resources/hiv-pep-post-exposure-prophylaxis-guide", permanent: true },
      { source: "/care/:slug", destination: "/treatments", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "api.qrserver.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

export default nextConfig;
