import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Premium Frozen Foods",
    headline: "Flash-Frozen Peak Freshness",
    description: "Premium frozen fruits, vegetables, proteins, and prepared meals — flash-frozen at peak ripeness to lock in flavor and nutrition.",
    primaryCta: "Shop All Products",
    secondaryCta: "Storage Guide",
  },
  productCatalog: {
    heading: "Our Frozen Range",
    badge: "Frozen",
    items: [
      { name: "Wild Blueberries", price: "$6.99/bag" },
      { name: "Organic Spinach", price: "$4.49/bag" },
      { name: "Atlantic Salmon", price: "$12.99/lb" },
      { name: "Mixed Vegetables", price: "$5.49/bag" },
      { name: "Chicken Breasts", price: "$9.99/lb" },
      { name: "Mango Chunks", price: "$7.49/bag" },
    ],
  },
  storageGuide: {
    heading: "How to Store Frozen Foods",
    description: "Maximize freshness and minimize waste",
    tips: [
      { title: "Freezer Temp", description: "Keep at 0°F (-18°C) or below for optimal quality" },
      { title: "Shelf Life", description: "Fruits & veggies: 8-12 months. Meat: 4-12 months" },
      { title: "Packaging", description: "Keep sealed. Remove air for freezer burn prevention" },
      { title: "Thawing", description: "Overnight in fridge or use cold water method" },
    ],
  },
  bulkPricing: {
    heading: "Volume Discounts",
    tiers: [
      { range: "1-9 units", discount: "0%", badge: "Retail" },
      { range: "10-49 units", discount: "5%", badge: "Bulk" },
      { range: "50-199 units", discount: "10%", badge: "Wholesale" },
      { range: "200+ units", discount: "15%", badge: "Distributor" },
    ],
  },
  deliveryInfo: {
    heading: "From Freezer to Freezer",
    features: [
      { title: "Insulated Packaging", description: "Triple-layer insulation with dry ice keeps items frozen for 48+ hours" },
      { title: "Temperature Tracked", description: "Real-time temp monitoring from our freezer to your door" },
      { title: "Scheduled Delivery", description: "Choose your delivery window. We deliver 6 days a week." },
    ],
  },
};

export default content;
