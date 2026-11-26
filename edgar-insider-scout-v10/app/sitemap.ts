import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://edgar-insider-scout.vercel.app";
  return [
    { url: `${base}/dashboard`, priority: 1.0 },
    { url: `${base}/filings`, priority: 0.9 },
    { url: `${base}/contacts`, priority: 0.8 },
    { url: `${base}/signals`, priority: 0.9 },
    { url: `${base}/settings`, priority: 0.4 },
  ];
}
