import { type TemplateVariant, type TemplateCategory, type TemplatePage } from "~/data/templates";

export type ArchetypeId = "classic" | "sidebar" | "split" | "bold" | "magazine";

export interface ArchetypeNavConfig {
  links: { label: string; href: string }[];
  cta?: { label: string; href: string };
  cart?: boolean;
  search?: boolean;
  megaMenu?: { title: string; items: string[] }[];
}

export interface ArchetypeNewsletterConfig {
  title: string;
  subtitle: string;
  icon?: string;
  placeholder?: string;
  disclaimer?: string;
}

export interface ArchetypeFooterGroup {
  title: string;
  links: string[];
}

export interface ArchetypeFooterConfig {
  description: string;
  groups: ArchetypeFooterGroup[];
  socials: string[];
  copyright: string;
  light?: boolean;
}

export interface ArchetypeConfig {
  nav: ArchetypeNavConfig;
  newsletter: ArchetypeNewsletterConfig;
  footer: ArchetypeFooterConfig;
}

export interface ArchetypeProps {
  children: React.ReactNode;
  variant: TemplateVariant;
  category: TemplateCategory;
  config: ArchetypeConfig;
}

export { default as TemplateBar } from "./TemplateBar";
export { UseTemplateModal } from "./UseTemplateModal";

const socialUrls: Record<string, string> = {
  Twitter: "https://twitter.com",
  Facebook: "https://facebook.com",
  Instagram: "https://instagram.com",
  YouTube: "https://youtube.com",
  LinkedIn: "https://linkedin.com",
  Spotify: "https://spotify.com",
  TikTok: "https://tiktok.com",
  Pinterest: "https://pinterest.com",
};

const knownPages: Record<string, string> = {
  Privacy: "#",
  Terms: "#",
  "Shipping Info": "#",
  Returns: "#",
  Careers: "#",
};

export function linkHref(label: string, slug: string, variantId: string, pages?: TemplatePage[]) {
  if (label === "Home") return `/templates/${slug}/${variantId}`;
  const pageSlug = label.toLowerCase().replace(/\s+/g, "-");
  if (pages?.find((p) => p.slug === pageSlug)) {
    return `/templates/${slug}/${variantId}/${pageSlug}`;
  }
  if (socialUrls[label]) return socialUrls[label];
  if (knownPages[label]) return knownPages[label];
  return "#";
}
