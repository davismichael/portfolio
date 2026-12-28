import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The resume and the portfolio are self-contained pages in public/.
  async rewrites() {
    return [
      { source: "/resume", destination: "/resume/index.html" },
      { source: "/portfolio", destination: "/portfolio/index.html" },
      {
        source: "/portfolio/:page(wisecode|strider|breakoff|arbiter)",
        destination: "/portfolio/:page.html",
      },
    ];
  },
  // Old case study addresses open the new case studies. Temporary (307) for
  // now, so browsers don't remember them if anything needs to change.
  async redirects() {
    const to = (source: string, destination: string) => ({
      source,
      destination,
      permanent: false,
    });
    return [
      to("/case-study/rfi-automation", "/portfolio/strider"),
      to("/case-study/make-payments", "/portfolio/arbiter"),
      to("/case-study/interactive-video", "/portfolio"),
      to("/case-study/shop-on-live-video", "/portfolio"),
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
