import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Premium Textile Supplier",
    headline: "The Finest Materials for Your Craft",
    description: "Premium fabrics by the yard — cotton, silk, wool, linen, and more. Order swatches before you buy in bulk.",
    primaryCta: "Browse Fabrics",
    secondaryCta: "Order Swatches",
    tags: ["200+ Fabrics", "Swatch Available", "Bulk Discounts"],
  },
  fabricCategories: {
    badge: "Fabric Categories",
    title: "Find Your Perfect Fabric",
    description: "Curated by type, quality, and application",
    viewAllText: "View All →",
    items: [
      { name: "Cotton", desc: "Breathable, versatile everyday fabric", types: "12 varieties" },
      { name: "Silk", desc: "Luxurious, smooth, natural sheen", types: "8 varieties" },
      { name: "Wool", desc: "Warm, durable, premium quality", types: "10 varieties" },
      { name: "Linen", desc: "Lightweight, crisp, eco-friendly", types: "6 varieties" },
      { name: "Polyester", desc: "Durable, wrinkle-resistant blends", types: "14 varieties" },
      { name: "Blends", desc: "Custom blends for specific needs", types: "9 varieties" },
    ],
  },
  pricePerYard: {
    badge: "Pricing",
    title: "Price Per Yard",
    description: "Competitive wholesale pricing on all our fabrics",
    headers: ["Fabric", "Price / Yard", "Width", "Min Order"],
    items: [
      { name: "Cotton Poplin", price: "$4.50", width: "44\u2033", moq: "10 yds" },
      { name: "Silk Chiffon", price: "$12.00", width: "54\u2033", moq: "5 yds" },
      { name: "Merino Wool", price: "$18.50", width: "58\u2033", moq: "5 yds" },
      { name: "Belgian Linen", price: "$14.00", width: "54\u2033", moq: "10 yds" },
      { name: "Polyester Crepe", price: "$3.80", width: "44\u2033", moq: "20 yds" },
      { name: "Cotton-Linen Blend", price: "$8.50", width: "54\u2033", moq: "10 yds" },
    ],
  },
  swatchOrdering: {
    badge: "Swatches",
    title: "Feel Before You Buy",
    description: "Order swatch packs to experience the texture, weight, and color of our fabrics before committing to a bulk order.",
    cta: "Order Swatch Packs",
    features: ["Free swatch delivery", "Up to 10 swatches per pack", "Color-accurate samples", "Easy online ordering"],
    items: [
      { name: "Cotton Pack", items: "10 swatches" },
      { name: "Silk Pack", items: "8 swatches" },
      { name: "Wool Pack", items: "10 swatches" },
      { name: "Linen Pack", items: "6 swatches" },
    ],
  },
  bulkDiscounts: {
    badge: "Bulk Discounts",
    title: "Save More on Volume",
    description: "Automatic discounts applied at every tier",
    tiers: [
      { tier: "Standard", qty: "10\u201350 yds", discount: "\u2014", badge: "" },
      { tier: "Volume", qty: "51\u2013200 yds", discount: "10% off", badge: "Popular" },
      { tier: "Wholesale", qty: "201\u20131000 yds", discount: "18% off", badge: "Best Value" },
      { tier: "Enterprise", qty: "1000+ yds", discount: "Custom pricing", badge: "Contact Us" },
    ],
  },
};

export default content;
