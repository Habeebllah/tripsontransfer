import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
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
      {
        protocol: "https",
        hostname: "gettranzport.sfo3.cdn.digitaloceanspaces.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "gettranzport.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tranzport-test.sfo3.cdn.digitaloceanspaces.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
