import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Spring 2026 Collection",
    headline: "Soft. Effortless.",
    description: "Whisper-light fabrics in muted tones. Minimal silhouettes reimagined for the modern wardrobe.",
    primaryCta: "Explore",
    secondaryCta: "Lookbook",
  },
  categories: {
    heading: "Categories",
    subtitle: "Curated for every occasion",
    items: [
      { name: "Dresses", count: "28 styles" },
      { name: "Tops", count: "34 styles" },
      { name: "Bottoms", count: "22 styles" },
      { name: "Outerwear", count: "16 styles" },
    ],
  },
  lookbook: {
    heading: "The Lookbook",
    subtitle: "Soft silhouettes for spring",
    items: [
      { name: "Silk Blouse", price: "$240" },
      { name: "Linen Blend Dress", price: "$320" },
      { name: "Wide Leg Pant", price: "$210" },
      { name: "Cropped Jacket", price: "$390" },
      { name: "Cashmere Crew", price: "$280" },
      { name: "Pleated Skirt", price: "$195" },
    ],
  },
  brandStory: {
    heading: "Clothes should be quiet so the person wearing them can be heard.",
    description: "Every piece is designed with intention — using natural fibers, gentle dyes, and timeless cuts that transcend seasons.",
  },
};

export default content;
