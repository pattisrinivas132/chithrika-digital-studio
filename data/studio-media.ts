import { editorialImages } from "@/data/editorial-images";
import type { PortfolioCategory } from "@/data/portfolio";
import { galleryPhotos } from "@/data/gallery-photos";
import { servicePhotoSets } from "@/data/service-page-photos";
import { studioServices } from "@/data/services";
import { weddingPageImages, weddingShowcasePhotos } from "@/data/wedding-page-images";
import { canonicalCloudinaryImagePath } from "@/lib/cloudinary";

export interface StudioMedia {
  key: string;
  src: string;
  title: string;
  description: string;
  category: PortfolioCategory;
  portfolio: boolean;
  locations: string[];
  kind: "image" | "video";
  changed: boolean;
  replaced: boolean;
  added: boolean;
}

export const heroVideoPath = "/images/brand/video.mp4";
export const heroPosterPath = "/images/home-refresh/home-wedding-ritual.webp";
export const ownerPortraitPath = "/images/brand/studio-owner-avatar.png";

export const serviceGalleryCategories = {
  preWedding: "Pre-Wedding",
  engagement: "Engagement",
  baby: "Baby & Milestones",
  events: "Events & Celebrations",
  maternity: "Maternity & Family",
  solo: "Solo Portraits",
  studio: "Studio Services",
} as const satisfies Record<string, PortfolioCategory>;

const assets = new Map<string, StudioMedia>();

function register(src: string, title: string, description: string, category: PortfolioCategory, location: string, kind: StudioMedia["kind"] = "image") {
  const key = canonicalCloudinaryImagePath(src);
  let asset = assets.get(key);
  if (!asset) {
    asset = {
      key, src: key, title, description, category, locations: [], kind,
      portfolio: false, changed: false, replaced: false, added: false,
    };
    assets.set(key, asset);
  }
  if (!asset.locations.includes(location)) asset.locations.push(location);
  if (location === "Life in Frames") asset.portfolio = true;
}

for (const photo of galleryPhotos) {
  register(photo.src, photo.title, photo.description, photo.category, "Life in Frames");
}

for (const [key, category] of Object.entries(serviceGalleryCategories)) {
  const { hero, album, deck } = servicePhotoSets[key];
  if (hero) register(hero.src, hero.label, hero.alt, category, category + " cover");
  for (const photo of [...album, ...deck]) {
    register(photo.src, photo.label, photo.alt, category, category + " gallery");
  }
}

const weddingGalleryPaths = new Set([...weddingShowcasePhotos.album, ...weddingShowcasePhotos.deck].map(photo => photo.src));
for (const photo of weddingPageImages) {
  if (weddingGalleryPaths.has(photo.src)) {
    register(photo.src, photo.label, photo.alt, "Weddings", "Weddings gallery");
    register(photo.src, photo.label, photo.alt, "Weddings", "Homepage");
  } else {
    const location = photo.id === "reve-wedding-hero" ? "Weddings cover" : "Image credits";
    register(photo.src, photo.label, photo.alt, "Weddings", location);
  }
}

for (const photo of editorialImages) {
  if (photo.id.startsWith("wedding-bento-") || [
    "home-prewedding", "home-engagement", "home-events", "home-baby", "home-maternity", "home-solo",
  ].includes(photo.id) || photo.src === heroPosterPath) {
    const asset = assets.get(canonicalCloudinaryImagePath(photo.src));
    if (asset) register(photo.src, photo.label, photo.description, asset.category, "Homepage");
  }
}
for (const service of studioServices) {
  register(service.image, service.title, service.imageAlt, "Studio Services", "Studio services");
}

register(heroVideoPath, "Homepage film", "The film playing on the studio homepage.", "Weddings", "Homepage", "video");
register(ownerPortraitPath, "Studio owner portrait", "Portrait illustration for the studio owner profile", "Studio Services", "About");

export const seedMedia = Array.from(assets.values());
