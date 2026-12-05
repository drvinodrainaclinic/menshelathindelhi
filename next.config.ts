import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old placeholder vlog URLs (pointed to unrelated videos) -> real video library
    return [
      { source: "/vlog/hiv-treatment-basics-delhi", destination: "/vlog/hiv-treatment-in-delhi-weight-loss-and-cd4-count", permanent: true },
      { source: "/vlog/pep-guidance-within-72-hours", destination: "/vlog/hiv-exposure-what-is-pep-72-hours-ke-andar", permanent: true },
      { source: "/vlog/confidential-sti-testing-delhi-video", destination: "/vlog/how-stds-and-stis-spread-common-types-explained", permanent: true },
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
