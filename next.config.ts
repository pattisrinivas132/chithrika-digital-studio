import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

if (process.env.NODE_ENV === "development") void initOpenNextCloudflareForDev({ remoteBindings: false });

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/portfolio", destination: "/services", permanent: true },
      { source: "/services/photo-gallery", destination: "/services", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingRoot: process.cwd(),
  images: {
    loader: "custom",
    loaderFile: "./cloudinary-loader.ts",
    qualities: [75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pinimg.com",
        pathname: "/originals/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
