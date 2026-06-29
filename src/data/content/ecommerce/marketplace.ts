import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "100k+ Products Available",
    headline: "Discover Everything You Need",
    description: "Shop from thousands of independent sellers. Curated quality, trusted community, competitive prices.",
    searchPlaceholder: "Search products, stores, categories...",
  },
  categoryPills: {
    items: ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Books"],
  },
  productGrid: {
    heading: "Featured Products",
    items: [
      { name: "Wireless Headphones", price: "$149", rating: 4.8, reviewCount: 234, store: "TechGrove", badge: "Best Seller" },
      { name: "Organic Cotton Tee", price: "$38", rating: 4.5, reviewCount: 189, store: "EcoThreads", badge: "Eco" },
      { name: "Ceramic Plant Pot", price: "$42", rating: 4.7, reviewCount: 97, store: "UrbanNest", badge: null },
      { name: "Vitamin C Serum", price: "$54", rating: 4.6, reviewCount: 412, store: "GlowLab", badge: "Trending" },
      { name: "Yoga Mat Premium", price: "$79", rating: 4.4, reviewCount: 156, store: "ZenFit", badge: null },
      { name: "Leather Journal", price: "$28", rating: 4.9, reviewCount: 73, store: "CraftedCo", badge: "Handmade" },
      { name: "Smart Water Bottle", price: "$45", rating: 4.3, reviewCount: 201, store: "HydraTech", badge: null },
      { name: "Wool Blanket", price: "$89", rating: 4.8, reviewCount: 64, store: "CozyHome", badge: "New" },
      { name: "Running Sneakers", price: "$129", rating: 4.6, reviewCount: 328, store: "StridePro", badge: null },
      { name: "Bamboo Cutting Board", price: "$34", rating: 4.7, reviewCount: 112, store: "KitchenCraft", badge: "Bestseller" },
      { name: "Scented Candle Set", price: "$48", rating: 4.5, reviewCount: 87, store: "Wick & Co", badge: null },
      { name: "Canvas Backpack", price: "$65", rating: 4.4, reviewCount: 145, store: "NomadGear", badge: "Sale" },
    ],
  },
  features: {
    items: [
      { label: "Buyer Protection", desc: "Shop with confidence on every purchase" },
      { label: "Free Returns", desc: "30-day returns on eligible items" },
      { label: "Secure Payments", desc: "Multiple trusted payment options" },
      { label: "24/7 Support", desc: "Dedicated help center always available" },
    ],
  },
};

export default content;
