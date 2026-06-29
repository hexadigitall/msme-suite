import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Creative Studio — Est. 2024",
    headline: "Dark Matter",
    description: "We craft cinematic visual identities for brands that dare to stand in the shadows.",
    primaryCta: "View Portfolio",
    secondaryCta: "Inquire",
  },
  featuredWork: {
    heading: "Selected Works",
    subtitle: "Projects that pushed boundaries",
    items: [
      { name: "Ethereal Identity", category: "Branding", year: "2026" },
      { name: "Onyx Collection", category: "Product", year: "2026" },
      { name: "Noir Campaign", category: "Visual", year: "2025" },
      { name: "Phantom UI", category: "Digital", year: "2025" },
      { name: "Shadow Film", category: "Motion", year: "2025" },
      { name: "Obsidian Space", category: "Installation", year: "2024" },
    ],
  },
  parallaxStrip: {
    heading: "Our Philosophy",
    quote: "In a world full of light, it's the shadows that define us.",
  },
  services: {
    heading: "What We Do",
    subtitle: "Full-service creative studio",
    items: [
      { title: "Brand Identity", desc: "Visual identities that leave a lasting impression. From logos to full brand systems." },
      { title: "Digital Design", desc: "Websites, apps, and interactive experiences crafted with precision and soul." },
      { title: "Motion & Film", desc: "Cinematic storytelling through animation, video, and visual effects." },
    ],
  },
};

export default content;
