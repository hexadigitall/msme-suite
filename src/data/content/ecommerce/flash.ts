import type { TemplateContent } from "../types";

const content: TemplateContent = {
  urgencyBar: {
    text: "Flash Sale ends in 2 hours!",
    subtitle: "Up to 70% off limited stock",
  },
  hero: {
    badge: "Limited Time Event",
    headline: "Flash Sale",
    description: "Massive discounts on top brands for the next 2 hours. Once they're gone, they're gone.",
    primaryCta: "Shop Flash Deals",
    secondaryCta: "View Categories",
  },
  dealCategories: {
    items: ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Accessories", "Kids", "Books"],
  },
  flashDeals: {
    heading: "Flash Deals",
    subtitle: "Limited stock. Prices drop until they're gone.",
    items: [
      { name: "Wireless Earbuds Pro", price: "$49", original: "$149", discount: "67%", remaining: 23, total: 80 },
      { name: "Smart Watch Series X", price: "$99", original: "$299", discount: "67%", remaining: 15, total: 60 },
      { name: "Bluetooth Speaker", price: "$29", original: "$79", discount: "63%", remaining: 38, total: 100 },
      { name: "Noise-Canceling Headphones", price: "$79", original: "$249", discount: "68%", remaining: 12, total: 45 },
      { name: "Portable Charger 20k", price: "$19", original: "$49", discount: "61%", remaining: 45, total: 120 },
      { name: "Wireless Charging Pad", price: "$14", original: "$39", discount: "64%", remaining: 52, total: 150 },
      { name: "Fitness Tracker Pro", price: "$39", original: "$119", discount: "67%", remaining: 28, total: 70 },
      { name: "Mini Projector", price: "$69", original: "$199", discount: "65%", remaining: 8, total: 30 },
      { name: "Mechanical Keyboard", price: "$44", original: "$129", discount: "66%", remaining: 19, total: 55 },
      { name: "Webcam 4K", price: "$34", original: "$99", discount: "66%", remaining: 31, total: 90 },
      { name: "Smart Plug 4-Pack", price: "$24", original: "$69", discount: "65%", remaining: 41, total: 110 },
      { name: "Laptop Stand Adjustable", price: "$29", original: "$79", discount: "63%", remaining: 36, total: 85 },
    ],
  },
  bundleOffer: {
    badge: "Bundle & Save",
    title: "Tech Starter Bundle",
    description: "Get the Earbuds Pro + Charger + Case for one unbeatable price.",
    price: "$69",
    originalPrice: "$237",
    cta: "Get the Bundle",
  },
};

export default content;
