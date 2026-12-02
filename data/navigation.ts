import type { NavLink } from "@/types/studio";

export const photographyServiceLinks: NavLink[] = [
  { label: "Weddings", href: "/weddings", description: "Photography and cinematography" },
  { label: "Pre-Wedding", href: "/pre-wedding", description: "Romantic couple sessions" },
  { label: "Engagement", href: "/engagement", description: "Couple portraits and celebrations" },
  { label: "Events", href: "/events", description: "Ceremonies and celebrations" },
  { label: "Baby & Milestones", href: "/baby-newborn", description: "Birthdays and growing-up portraits" },
  { label: "Maternity & Family", href: "/maternity-family", description: "Natural portraits" },
  { label: "Solo Portraits", href: "/solo-portraits", description: "Individual and milestone portraits" },
];

const studioServicesLink: NavLink = {
  label: "Studio Services",
  href: "/studio-services",
  description: "Prints, portraits, frames and albums",
};

export const photoGalleryLink: NavLink = {
  label: "Photo Gallery",
  href: "/services/photo-gallery",
  description: "Browse photographs from every service",
};

export const serviceLinks: NavLink[] = [...photographyServiceLinks, studioServicesLink, photoGalleryLink];

export const mainLinks = {
  home: { label: "Home", href: "/" } as NavLink,
  services: { label: "Services", href: "/services" } as NavLink,
  about: { label: "About", href: "/about" } as NavLink,
  contact: { label: "Contact", href: "/contact" } as NavLink,
  imageCredits: { label: "Image Credits", href: "/image-credits" } as NavLink,
};

export const bookingCta: NavLink = { label: "Book a Session", href: "/contact" };

/** Only real, implemented routes belong here. */
export const sitemapRoutes: string[] = [
  "/",
  mainLinks.services.href,
  "/weddings",
  "/pre-wedding",
  "/engagement",
  "/events",
  "/baby-newborn",
  "/maternity-family",
  "/solo-portraits",
  "/studio-services",
  photoGalleryLink.href,
  "/about",
  "/contact",
  "/image-credits",
];
