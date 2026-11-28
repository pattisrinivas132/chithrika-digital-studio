import { editorialImages } from "@/data/editorial-images";
import { portfolioPhotoAdditions } from "@/data/portfolio-additions";
import { studioServices } from "@/data/services";
import { canonicalCloudinaryImagePath } from "@/lib/cloudinary";

export const portfolioCategories = [
  "Weddings",
  "Pre-Wedding",
  "Engagement",
  "Events & Celebrations",
  "Baby & Milestones",
  "Maternity & Family",
  "Solo Portraits",
  "Studio Services",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export interface PortfolioItem {
  id: string;
  src: string;
  title: string;
  description: string;
  category: PortfolioCategory;
}

function categoryForEditorialImage(id: string): PortfolioCategory {
  if (
    id.startsWith("wedding-") ||
    id.startsWith("atelier-") ||
    id.startsWith("home-feature") ||
    id === "home-hero" ||
    id === "home-inset" ||
    id === "about-studio"
  ) {
    return "Weddings";
  }
  if (id.startsWith("prewedding-") || id === "home-prewedding") return "Pre-Wedding";
  if (id.startsWith("engagement-") || id === "home-engagement") return "Engagement";
  if (id.startsWith("events-") || id === "home-events") return "Events & Celebrations";
  if (id.startsWith("baby-") || id === "home-baby") return "Baby & Milestones";
  if (id.startsWith("maternity-") || id.startsWith("motherhood-") || id === "home-maternity") {
    return "Maternity & Family";
  }
  if (id.startsWith("solo-") || id === "home-solo") return "Solo Portraits";
  if (id.startsWith("studio-")) return "Studio Services";
  throw new Error(`No portfolio category is assigned to editorial image "${id}".`);
}

const itemsByPath = new Map<string, PortfolioItem>();

for (const image of editorialImages) {
  const src = canonicalCloudinaryImagePath(image.src);
  if (src !== image.src || itemsByPath.has(src)) continue;

  itemsByPath.set(src, {
    id: image.id,
    src,
    title: image.label,
    description: image.description,
    category: categoryForEditorialImage(image.id),
  });
}

for (const service of studioServices) {
  const src = canonicalCloudinaryImagePath(service.image);
  if (itemsByPath.has(src)) continue;

  itemsByPath.set(src, {
    id: `studio-service-${src}`,
    src,
    title: service.title,
    description: service.summary,
    category: "Studio Services",
  });
}

for (const image of portfolioPhotoAdditions) {
  const src = canonicalCloudinaryImagePath(image.src);
  if (itemsByPath.has(src)) continue;

  itemsByPath.set(src, {
    id: image.id,
    src,
    title: image.title,
    description: image.description,
    category: image.category,
  });
}

export const portfolioItems = Array.from(itemsByPath.values());
