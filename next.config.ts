import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.dribbble.com",
      },
      {
        protocol: "https",
        hostname: "portfolio-clay-assets-fahrizp24s-projects.vercel.app",
      },
      {
        protocol: "https",
        hostname: "portfolio-clay-assets2-fahrizp24s-projects.vercel.app",
      },
    ],
  },
};

export default nextConfig;
