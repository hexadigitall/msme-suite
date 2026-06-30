import type { WidgetType, WidgetData } from "./types";

export interface WidgetDefinition {
  type: WidgetType;
  label: string;
  icon: string;
  defaultData: () => WidgetData;
}

const widgetDefinitions: WidgetDefinition[] = [
  {
    type: "hero",
    label: "Hero Section",
    icon: "🏠",
    defaultData: (): WidgetData => ({
      badge: "Welcome",
      headline: "Your Headline Here",
      description: "A compelling description that captures attention.",
      primaryCta: "Get Started",
      secondaryCta: "Learn More",
      features: ["Feature 1", "Feature 2", "Feature 3"],
    }),
  },
  {
    type: "text-block",
    label: "Text Block",
    icon: "📝",
    defaultData: (): WidgetData => ({
      heading: "About This Section",
      body: "Write your content here. This is a text block that can contain paragraphs of information about your business, services, or anything you want to share.",
    }),
  },
  {
    type: "image",
    label: "Image",
    icon: "🖼️",
    defaultData: (): WidgetData => ({
      src: "/placeholder.svg",
      alt: "Image description",
      caption: "Optional caption",
    }),
  },
  {
    type: "gallery",
    label: "Gallery",
    icon: "🖼️",
    defaultData: (): WidgetData => ({
      heading: "Gallery",
      subtitle: "A collection of highlights",
      items: [
        { label: "Item 1" },
        { label: "Item 2" },
        { label: "Item 3" },
        { label: "Item 4" },
      ],
    }),
  },
  {
    type: "video",
    label: "Video",
    icon: "🎥",
    defaultData: (): WidgetData => ({
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      caption: "Optional video caption",
    }),
  },
  {
    type: "button",
    label: "Button",
    icon: "🔘",
    defaultData: (): WidgetData => ({
      label: "Click Here",
      href: "#",
      variant: "primary",
    }),
  },
  {
    type: "features",
    label: "Features Grid",
    icon: "⭐",
    defaultData: (): WidgetData => ({
      heading: "Features",
      subtitle: "What we offer",
      items: [
        { name: "Feature One", desc: "Description of feature one" },
        { name: "Feature Two", desc: "Description of feature two" },
        { name: "Feature Three", desc: "Description of feature three" },
      ],
    }),
  },
  {
    type: "testimonials",
    label: "Testimonials",
    icon: "💬",
    defaultData: (): WidgetData => ({
      heading: "What People Say",
      items: [
        { name: "Jane Doe", role: "Customer", text: "Amazing experience! Would highly recommend." },
        { name: "John Smith", role: "Client", text: "Exceptional quality and service." },
      ],
    }),
  },
  {
    type: "pricing",
    label: "Pricing Table",
    icon: "💰",
    defaultData: (): WidgetData => ({
      heading: "Pricing",
      subtitle: "Choose your plan",
      tiers: [
        { name: "Basic", price: "$9", features: ["Feature A", "Feature B"], cta: "Get Started" },
        { name: "Pro", price: "$29", features: ["Feature A", "Feature B", "Feature C"], cta: "Get Started", popular: true },
        { name: "Enterprise", price: "$99", features: ["All features"], cta: "Contact Us" },
      ],
    }),
  },
  {
    type: "menu",
    label: "Menu Items",
    icon: "🍽️",
    defaultData: (): WidgetData => ({
      heading: "Our Menu",
      subtitle: "Delicious selections",
      items: [
        { name: "Item One", description: "Description of item one", price: "$12", badge: "Popular" },
        { name: "Item Two", description: "Description of item two", price: "$15" },
        { name: "Item Three", description: "Description of item three", price: "$18" },
      ],
    }),
  },
  {
    type: "divider",
    label: "Divider",
    icon: "➖",
    defaultData: (): WidgetData => ({
      style: "line",
    }),
  },
  {
    type: "form",
    label: "Contact Form",
    icon: "📋",
    defaultData: (): WidgetData => ({
      heading: "Get in Touch",
      fields: [
        { type: "text", label: "Name", placeholder: "Your name", required: true },
        { type: "email", label: "Email", placeholder: "your@email.com", required: true },
        { type: "textarea", label: "Message", placeholder: "Your message", required: true },
      ],
      buttonText: "Send Message",
    }),
  },
  {
    type: "link-list",
    label: "Link List",
    icon: "🔗",
    defaultData: (): WidgetData => ({
      heading: "Quick Links",
      links: [
        { label: "Link One", href: "#" },
        { label: "Link Two", href: "#" },
        { label: "Link Three", href: "#" },
      ],
    }),
  },
  {
    type: "logo",
    label: "Logo",
    icon: "🏷️",
    defaultData: (): WidgetData => ({
      src: "/placeholder.svg",
      alt: "Brand logo",
      link: "",
      size: "md",
    }),
  },
  {
    type: "grid",
    label: "Grid Layout",
    icon: "📐",
    defaultData: (): WidgetData => ({
      columns: 2,
      gap: "md",
      cells: [
        { widgets: [] },
        { widgets: [] },
      ],
    }),
  },
  {
    type: "social",
    label: "Social Media",
    icon: "📱",
    defaultData: (): WidgetData => ({
      platforms: [
        { platform: "instagram", url: "https://instagram.com/yourbrand" },
        { platform: "facebook", url: "https://facebook.com/yourbrand" },
        { platform: "twitter", url: "https://twitter.com/yourbrand" },
      ],
      displayMode: "icons",
      heading: "Follow Us",
    }),
  },
  {
    type: "group",
    label: "Group",
    icon: "📦",
    defaultData: (): WidgetData => ({
      widgets: [],
    }),
  },
  {
    type: "pay-button",
    label: "Pay Button",
    icon: "💳",
    defaultData: (): WidgetData => ({
      label: "Pay Now",
      amount: 5000,
      description: "Payment for services",
      buttonVariant: "primary",
    }),
  },
  {
    type: "typography",
    label: "Typography",
    icon: "🔤",
    defaultData: (): WidgetData => ({
      heading: "Styled Heading",
      body: "Customize the font properties for this text block.",
      headingFont: "Inter",
      headingWeight: 700,
      headingSize: "2rem",
      bodyFont: "Inter",
      bodyWeight: 400,
      bodySize: "1rem",
      lineHeight: "1.6",
      letterSpacing: "normal",
      alignment: "left",
    }),
  },
];

export function getWidgetDefinition(type: WidgetType): WidgetDefinition | undefined {
  return widgetDefinitions.find((w) => w.type === type);
}

export function getAllWidgetDefinitions(): WidgetDefinition[] {
  return widgetDefinitions;
}

export function getDefaultWidgetData(type: WidgetType): WidgetData {
  const def = getWidgetDefinition(type);
  return def ? def.defaultData() : widgetDefinitions[0]?.defaultData() ?? ({} as WidgetData);
}

export function getWidgetLabel(type: WidgetType): string {
  return getWidgetDefinition(type)?.label ?? type;
}

export function getWidgetIcon(type: WidgetType): string {
  return getWidgetDefinition(type)?.icon ?? "📦";
}
