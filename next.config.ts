import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingRoot: process.cwd(),
  images: {
    loader: "custom",
    loaderFile: "./cloudinary-loader.ts",
    qualities: [65, 75],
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
