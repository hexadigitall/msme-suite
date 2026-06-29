import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Custom Tailoring & Alterations",
    headline: "Perfect Fit. Every Time.",
    description: "Expert tailoring, alterations, and custom garments crafted to your exact measurements.",
    primaryCta: "Book a Fitting",
    secondaryCta: "View Services",
    features: ["Custom Fit Guarantee", "Premium Fabrics", "Expert Stitchers"],
  },
  serviceCatalog: {
    heading: "Our Services",
    description: "From simple alterations to bespoke creations",
    services: [
      { name: "Alterations", description: "Hemming, taking in, letting out, and more", price: "From $25" },
      { name: "Custom Suits", description: "Bespoke suits tailored to your exact measurements", price: "From $450" },
      { name: "Dresses & Gowns", description: "Custom evening wear, bridal, and formal dresses", price: "From $350" },
      { name: "Shirts & Blouses", description: "Custom-fitted shirts with your choice of fabric", price: "From $85" },
      { name: "Trousers & Skirts", description: "Perfect-length trousers and fitted skirts", price: "From $65" },
      { name: "Repairs & Restoration", description: "Zipper fixes, patching, and garment restoration", price: "From $20" },
    ],
  },
  fabricOptions: {
    heading: "Premium Fabric Selection",
    description: "Choose from the finest materials sourced worldwide",
    fabrics: [
      { name: "Italian Wool", description: "Premium suiting from Biella" },
      { name: "Egyptian Cotton", description: "Luxurious 1000-thread count" },
      { name: "Silk", description: "Pure mulberry silk for evening wear" },
      { name: "Linen", description: "Lightweight Belgian linen" },
      { name: "Cashmere", description: "Fine Mongolian cashmere" },
      { name: "Cotton Blends", description: "Versatile everyday fabrics" },
    ],
  },
  portfolio: {
    heading: "Our Work",
    description: "A selection of our recent creations",
    items: [
      { title: "Bespoke Suit", description: "Italian wool, two-piece" },
      { title: "Evening Gown", description: "Silk, floor-length" },
      { title: "Custom Shirt", description: "Egyptian cotton, slim fit" },
      { title: "Wedding Dress", description: "Lace overlay, fitted bodice" },
    ],
  },
  measurementBooking: {
    heading: "Book a Measurement",
    description: "Schedule a fitting appointment at your convenience",
  },
};

export default content;
