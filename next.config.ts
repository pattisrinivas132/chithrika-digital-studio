import type { NextConfig } from "next";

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
