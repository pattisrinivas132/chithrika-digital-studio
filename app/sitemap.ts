import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/data/navigation";
import { getSiteUrl, isIndexingAllowed } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  // Absolute URLs need a configured origin, and demo content should not be advertised.
  if (!siteUrl || !isIndexingAllowed()) return [];
  return sitemapRoutes.map((path) => ({
    url: new URL(path, `${siteUrl}/`).toString(),
  }));
}
