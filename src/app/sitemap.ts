import type { MetadataRoute } from "next";

const BASE = "https://davismakes.com";

// Only pages clients should find. Update the date when the page really changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: "2026-12-29" },
    { url: `${BASE}/work/mountain-crane`, lastModified: "2026-12-29" },
    { url: `${BASE}/work/elevation`, lastModified: "2026-12-29" },
  ];
}
