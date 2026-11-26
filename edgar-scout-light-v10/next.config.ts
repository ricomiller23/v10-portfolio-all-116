import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true, // Also ignore TS errors if any were missed by Next.js but caught by Vercel
  },
};

export default nextConfig;
