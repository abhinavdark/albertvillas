import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [160, 256, 384, 512, 640],
    qualities: [66, 70, 72, 80],
    minimumCacheTTL: 31536000,
  },
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/es",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/alquiler",
        destination: "/es/rentals",
        permanent: true,
      },
      {
        source: "/venta",
        destination: "/es/properties",
        permanent: true,
      },
      {
        source: "/contacto",
        destination: "/es/contact",
        permanent: true,
      },
      {
        source: "/nosotros",
        destination: "/es/about",
        permanent: true,
      },
      {
        source: "/servicios",
        destination: "/es/services",
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
