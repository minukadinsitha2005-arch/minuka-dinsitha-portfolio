import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET ? [{
      protocol: "https",
      hostname: "cdn.sanity.io",
      port: "",
      pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID.trim()}/${process.env.NEXT_PUBLIC_SANITY_DATASET.trim()}/**`,
      search: "",
    }] : [],
    maximumRedirects: 0,
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
