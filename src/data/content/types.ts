export interface ContentHero {
  badge: string;
  headline: string;
  description: string;
  primaryCta: string;
  secondaryCta?: string;
  features?: string[];
}

export interface ContentMenuItem {
  name: string;
  description: string;
  price: string;
  badge?: string;
}

export interface ContentMenuCategory {
  name: string;
  items: ContentMenuItem[];
}

export interface ContentGalleryItem {
  name: string;
  badge?: string;
}

export interface ContentEventItem {
  day: string;
  title: string;
  description: string;
}

export interface ContentTier {
  name: string;
  capacity: string;
  perks: string[];
  cta: string;
}

export interface ContentStep {
  step: string;
  title: string;
  description: string;
}

export interface ContentTestimonial {
  quote: string;
  author: string;
  role?: string;
}

export interface ContentBusinessInfo {
  name: string;
  tagline: string;
  description: string;
  established?: string;
  hours?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export type ContentField =
  | { type: "text"; key: string; label: string; value: string }
  | { type: "textarea"; key: string; label: string; value: string }
  | { type: "number"; key: string; label: string; value: number }
  | { type: "array"; key: string; label: string; items: ContentField[]; itemLabel: string }
  | { type: "group"; key: string; label: string; fields: ContentField[] };

export type SectionContent = Record<string, unknown>;
export type TemplateContent = Record<string, SectionContent>;
