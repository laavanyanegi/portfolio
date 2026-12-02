import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Medium feature images (pulled from the RSS feed)
    remotePatterns: [{ protocol: "https", hostname: "cdn-images-1.medium.com" }],
  },
  async redirects() {
    return [
      // the Airtel case study's slug changed; keep the old address working
      {
        source: "/projects/airtel-payments-bank-ncmc-recharge-case-study",
        destination: "/projects/airtel-thanks-app-redesigned-case-study",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
