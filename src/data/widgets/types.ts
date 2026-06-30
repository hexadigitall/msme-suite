export type WidgetType =
  | "hero"
  | "text-block"
  | "image"
  | "gallery"
  | "video"
  | "button"
  | "features"
  | "testimonials"
  | "pricing"
  | "menu"
  | "divider"
  | "form"
  | "link-list"
  | "logo"
  | "social"
  | "grid"
  | "group"
  | "typography"
  | "pay-button";

export interface WidgetLayout {
  width?: "full" | "wide" | "narrow" | "container";
  alignment?: "left" | "center" | "right";
}

export interface HeroWidgetData {
  badge?: string;
  headline: string;
  description: string;
  primaryCta?: string;
  secondaryCta?: string;
  features?: string[];
}

export interface TextBlockWidgetData {
  heading: string;
  body: string;
}

export interface ImageWidgetData {
  src: string;
  alt: string;
  caption?: string;
}

export interface GalleryWidgetData {
  heading?: string;
  subtitle?: string;
  items: { label: string; src?: string }[];
}

export interface VideoWidgetData {
  embedUrl: string;
  caption?: string;
}

export interface ButtonWidgetData {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
}

export interface FeaturesWidgetData {
  heading?: string;
  subtitle?: string;
  items: { name: string; desc: string; icon?: string }[];
}

export interface TestimonialsWidgetData {
  heading?: string;
  items: { name: string; role?: string; text: string }[];
}

export interface PricingWidgetData {
  heading?: string;
  subtitle?: string;
  tiers: { name: string; price: string; features: string[]; cta?: string; popular?: boolean; payAmount?: number }[];
}

export interface MenuWidgetData {
  heading: string;
  subtitle?: string;
  items: { name: string; description: string; price: string; badge?: string; payAmount?: number }[];
}

export interface DividerWidgetData {
  style?: "line" | "spacing" | "dots";
}

export interface FormWidgetData {
  heading: string;
  fields: { type: "text" | "email" | "textarea" | "select"; label: string; placeholder?: string; required?: boolean }[];
  buttonText: string;
}

export interface LinkListWidgetData {
  heading?: string;
  links: { label: string; href: string }[];
}

export interface LogoWidgetData {
  src: string;
  alt: string;
  link?: string;
  size?: "sm" | "md" | "lg";
}

export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "twitter"
  | "linkedin"
  | "youtube"
  | "tiktok"
  | "pinterest"
  | "github"
  | "whatsapp"
  | "email";

export interface SocialWidgetData {
  platforms: { platform: SocialPlatform; url: string }[];
  displayMode?: "icons" | "buttons";
  heading?: string;
}

export interface GridCellWidget {
  type: WidgetType;
  data: WidgetData;
}

export interface GridWidgetData {
  columns: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  cells: { widgets: GridCellWidget[] }[];
}

export interface GroupWidgetData {
  widgets: GridCellWidget[];
  label?: string;
}

export interface TypographyWidgetData {
  heading: string;
  body: string;
  headingFont?: string;
  headingWeight?: number;
  headingSize?: string;
  bodyFont?: string;
  bodyWeight?: number;
  bodySize?: string;
  lineHeight?: string;
  letterSpacing?: string;
  alignment?: "left" | "center" | "right" | "justify";
  color?: string;
}

export interface PayButtonWidgetData {
  label: string;
  amount: number;
  description: string;
  buttonVariant: "primary" | "secondary" | "outline";
}

export type WidgetData =
  | HeroWidgetData
  | TextBlockWidgetData
  | ImageWidgetData
  | GalleryWidgetData
  | VideoWidgetData
  | ButtonWidgetData
  | FeaturesWidgetData
  | TestimonialsWidgetData
  | PricingWidgetData
  | MenuWidgetData
  | DividerWidgetData
  | FormWidgetData
  | LinkListWidgetData
  | LogoWidgetData
  | SocialWidgetData
  | GridWidgetData
  | GroupWidgetData
  | TypographyWidgetData
  | PayButtonWidgetData;

export interface PageWidget {
  id: string;
  type: WidgetType;
  data: WidgetData;
  layout?: WidgetLayout;
}

export interface PageContent {
  widgets: PageWidget[];
}
