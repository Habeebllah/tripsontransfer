import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "apiv1.gettranzport.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
