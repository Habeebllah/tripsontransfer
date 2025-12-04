import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
