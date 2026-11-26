import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/"],
    },
    sitemap: "https://edgar-insider-scout.vercel.app/sitemap.xml",
  };
}
