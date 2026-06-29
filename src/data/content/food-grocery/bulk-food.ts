import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Wholesale — Bulk Pricing",
    headline: "Bulk Foods Wholesale Prices",
    description: "Restaurant supply, pantry staples, and specialty ingredients at wholesale pricing. Order by the case and save.",
    primaryCta: "Browse Categories",
    secondaryCta: "Request Quote",
  },
  categoryCards: {
    heading: "Product Categories",
    items: [
      { name: "Grains & Rice", items: "24 products" },
      { name: "Legumes & Beans", items: "18 products" },
      { name: "Spices & Seasonings", items: "36 products" },
      { name: "Cooking Oils", items: "12 products" },
      { name: "Flours & Mixes", items: "20 products" },
      { name: "Dried Fruits", items: "15 products" },
    ],
  },
  bulkPricing: {
    heading: "Volume Discount Tiers",
    description: "The more you order, the more you save",
    tiers: [
      { range: "1 — 5 cases", discount: "0%", badge: "Standard" },
      { range: "6 — 15 cases", discount: "5%", badge: "Volume" },
      { range: "16 — 50 cases", discount: "10%", badge: "Wholesale" },
      { range: "50+ cases", discount: "15%", badge: "Enterprise" },
    ],
  },
  orderForm: {
    heading: "Request a Bulk Quote",
  },
  deliveryInfo: {
    heading: "Delivery Info",
    features: [
      { title: "Free Freight", description: "On orders over $500 within the continental US" },
      { title: "Cold Chain", description: "Temperature-controlled shipping for perishables" },
      { title: "Scheduled Delivery", description: "Choose weekly, biweekly, or monthly recurring shipments" },
    ],
  },
};

export default content;
