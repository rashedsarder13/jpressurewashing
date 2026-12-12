import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [55, 75] },
  poweredByHeader: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
