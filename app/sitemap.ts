import type { MetadataRoute } from "next";
import { seo, isPlaceholder } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = !isPlaceholder(seo.siteUrl)
    ? seo.siteUrl
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000";
  return [{ url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
