import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Creatives was live until 2026-12-02; old links go to the room. Temporary (307) so browsers don't cache it.
  async redirects() {
    return [{ source: "/creatives/:path*", destination: "/", permanent: false }];
  },
  partialPrefetching: true,
  images: {
    // Medium feature images (pulled from the RSS feed)
    remotePatterns: [{ protocol: "https", hostname: "cdn-images-1.medium.com" }],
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
