import { portfolioItems, type PortfolioCategory, type PortfolioItem } from "@/data/portfolio";
import { servicePhotoSets } from "@/data/service-page-photos";
import { weddingPageImages } from "@/data/wedding-page-images";
import { canonicalCloudinaryImagePath } from "@/lib/cloudinary";

const serviceCategories = {
  preWedding: "Pre-Wedding",
  engagement: "Engagement",
  events: "Events & Celebrations",
  baby: "Baby & Milestones",
  maternity: "Maternity & Family",
  solo: "Solo Portraits",
  studio: "Studio Services",
} as const satisfies Record<string, PortfolioCategory>;

const photosBySource = new Map(portfolioItems.map(photo => [photo.src, photo]));

function includePhotos(
  photos: { src: string; label: string; alt: string }[],
  category: PortfolioCategory,
) {
  for (const photo of photos) {
    const src = canonicalCloudinaryImagePath(photo.src);
    if (!photosBySource.has(src)) {
      photosBySource.set(src, { id: src, src, title: photo.label, description: photo.alt, category });
    }
  }
}

includePhotos(weddingPageImages, "Weddings");
for (const [key, category] of Object.entries(serviceCategories)) {
  const { hero, album, deck } = servicePhotoSets[key];
  includePhotos([...(hero ? [hero] : []), ...album, ...deck], category);
}

export const galleryPhotos: PortfolioItem[] = Array.from(photosBySource.values());
