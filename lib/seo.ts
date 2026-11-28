import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/** Production origin from NEXT_PUBLIC_SITE_URL, or undefined when not configured. */
export function getSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || !parsed.hostname) return undefined;
    if (parsed.username || parsed.password) return undefined;
    return parsed.origin;
  } catch {
    return undefined;
  }
}

/** Indexing stays OFF until NEXT_PUBLIC_ALLOW_INDEXING="true" (demo content must not be indexed). */
export function isIndexingAllowed(): boolean {
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}

export function createMetadata({ title, description, path, absoluteTitle }: PageSeo): Metadata {
  const siteUrl = getSiteUrl();
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(siteUrl ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      ...(siteUrl ? { url: path } : {}),
      ...(siteUrl
        ? {
            images: [
              {
                url: "/brand/social-preview.png",
                width: 1200,
                height: 630,
                alt: `${siteConfig.name} — ${siteConfig.tagline}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(siteUrl ? { images: ["/brand/social-preview.png"] } : {}),
    },
  };
}
