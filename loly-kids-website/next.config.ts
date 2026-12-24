import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
    {
    source: "/api/:path*",
    destination: "https://api.lolykids-shop.com/api/:path*",
    },
    ]},
images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.lolykids-shop.com",
        pathname: "/media/**",
      },
    ],
  },};

export default nextConfig;
