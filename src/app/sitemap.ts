import type { MetadataRoute } from "next";

const BASE = "https://davismakes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/portfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/portfolio/wisecode`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/portfolio/strider`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/portfolio/breakoff`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/portfolio/arbiter`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
