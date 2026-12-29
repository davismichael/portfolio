import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // People with the link can open these; search engines leave them out.
  // Don't also block them in robots.txt, or crawlers never see this header.
  async headers() {
    return ["/portfolio", "/portfolio/:path*", "/resume", "/resume/:path*", "/Michael_Davis_Resume.pdf"].map(
      (source) => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex" }] }),
    );
  },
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
