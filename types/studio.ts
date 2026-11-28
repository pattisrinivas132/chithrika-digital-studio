export type ImageTone = "dark" | "beige" | "ivory" | "bronze";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface StoryService {
  slug: string;
  href: string;
  title: string;
  eyebrow: string;
  summary: string;
  imageAlt: string;
  imageLabel: string;
  enquiryValue: string;
}

export interface StudioService {
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface EnquiryOption {
  value: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  region: string;
  /** While true, a demonstration notice is shown and indexing stays off by default. */
  isDemo: boolean;
  /** Fill ONLY with genuine, verified details. Empty values are never rendered. */
  contact: {
    phone?: string;
    email?: string;
    whatsappUrl?: string;
    address?: string;
    hours?: string;
  };
  /** Fill ONLY with genuine URLs. Empty array renders nothing. */
  social: { label: string; href: string }[];
}
