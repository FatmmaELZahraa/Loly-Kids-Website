import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/",
        destination: "/ar",
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return [
      { source: "/ar/products", destination: "/ar/clothes" },
      { source: "/en/products", destination: "/en/clothes" },
      {
        source: "/api/:path*",
        destination: "https://api.lolykids-shop.com/api/:path*",
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.lolykids-shop.com",
        pathname: "/media/**",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
