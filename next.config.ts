import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The resume is a self-contained page in public/resume.
  async rewrites() {
    return [{ source: "/resume", destination: "/resume/index.html" }];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
