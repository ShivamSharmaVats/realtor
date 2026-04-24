import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/listings.html", destination: "/listings", permanent: true },
      { source: "/rent.html", destination: "/rent", permanent: true },
      { source: "/sell.html", destination: "/sell", permanent: true },
      { source: "/mortgage.html", destination: "/mortgage", permanent: true },
      { source: "/agents.html", destination: "/agents", permanent: true },
      {
        source: "/manage-rentals.html",
        destination: "/manage-rentals",
        permanent: true,
      },
      { source: "/advertise.html", destination: "/advertise", permanent: true },
      { source: "/help.html", destination: "/help", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/realtors.html", destination: "/realtors", permanent: true },
      { source: "/areas.html", destination: "/areas", permanent: true },
      { source: "/tools.html", destination: "/tools", permanent: true },
      { source: "/signin.html", destination: "/signin", permanent: true },
      { source: "/admin.html", destination: "/admin", permanent: true },
      { source: "/house.html", destination: "/listings", permanent: true },
    ];
  },
};

export default nextConfig;
