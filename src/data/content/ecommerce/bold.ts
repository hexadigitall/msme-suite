import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Drop 02.2026 — Now Live",
    headline: "Own the Spotlight",
    description: "Bold fashion for those who refuse to blend in. Limited drops, premium fabrication, uncompromising attitude.",
    primaryCta: "Shop the Drop",
    secondaryCta: "Lookbook",
  },
  brands: {
    items: ["Maison", "AVANT", "STUDIO", "KINETIC", "EDGE", "FORMA", "RADIANT", "VANGUARD"],
  },
  featuredDrop: {
    heading: "Featured Drop",
    subtitle: "The most sought-after pieces this season",
    items: [
      { name: "Structured Blazer", price: "$420", badge: "New" },
      { name: "Asymmetric Dress", price: "$320", badge: null },
      { name: "Platform Boot", price: "$280", badge: "Best Seller" },
      { name: "Chain Detail Bag", price: "$380", badge: null },
      { name: "Oversized Coat", price: "$550", badge: "Exclusive" },
      { name: "Wide Leg Trouser", price: "$260", badge: null },
      { name: "Cropped Top", price: "$140", badge: "New" },
      { name: "Statement Jacket", price: "$490", badge: null },
    ],
  },
  values: {
    items: [
      { label: "Limited Drops", desc: "Each piece produced in small batches" },
      { label: "Premium Materials", desc: "Japanese, Italian, and French textiles" },
      { label: "Carbon Neutral", desc: "Offsetting 100% of production emissions" },
      { label: "Free Express", desc: "Free worldwide shipping on orders $200+" },
    ],
  },
};

export default content;
