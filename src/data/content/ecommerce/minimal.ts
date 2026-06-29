import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "New Collection 2026",
    headline: "Minimal. Effortless.",
    description: "Carefully curated essentials for everyday living. Clean design, premium materials — delivered to your door.",
    primaryCta: "Shop the Collection",
    secondaryCta: "Browse Categories",
    features: ["Free shipping", "Easy returns", "Secure checkout"],
  },
  categories: {
    heading: "Shop by Category",
    subtitle: "Find exactly what you need",
    items: [
      { name: "Women", count: "124 items" },
      { name: "Men", count: "98 items" },
      { name: "Accessories", count: "67 items" },
      { name: "Sale", count: "Up to 40% off" },
    ],
  },
  featuredProducts: {
    heading: "Featured Products",
    subtitle: "Our most-loved pieces",
    items: [
      { name: "Wool Blend Coat", price: "$245", rating: 5, badge: "Best Seller" },
      { name: "Linen Shirt", price: "$89", rating: 4, badge: null },
      { name: "Leather Crossbody", price: "$165", rating: 5, badge: "New" },
      { name: "Cashmere Sweater", price: "$195", rating: 4, badge: null },
      { name: "Slim Fit Trousers", price: "$129", rating: 4, badge: null },
      { name: "Silk Scarf", price: "$65", rating: 5, badge: "Sale" },
      { name: "Cotton Tote", price: "$45", rating: 4, badge: null },
      { name: "Merino Crew", price: "$110", rating: 5, badge: "Best Seller" },
    ],
  },
  brandFeatures: {
    items: [
      { title: "Free Shipping", desc: "On all orders over $100" },
      { title: "Easy Returns", desc: "30-day no-questions policy" },
      { title: "Secure Payment", desc: "256-bit SSL encryption" },
      { title: "24/7 Support", desc: "Live chat & email support" },
    ],
  },
  testimonials: {
    heading: "Loved by our customers",
    subtitle: "Hear from the Minimal community",
    items: [
      { name: "Sarah Chen", role: "Verified Buyer", text: "The quality exceeded my expectations. The wool coat is absolutely stunning — I've received countless compliments." },
      { name: "James Walker", role: "Verified Buyer", text: "Shopping here is always a pleasure. Fast shipping, beautiful packaging, and the pieces last for years." },
      { name: "Emma Richards", role: "Verified Buyer", text: "I've never found a brand that balances minimalism with quality so perfectly. My entire wardrobe is slowly becoming Minimal." },
    ],
  },
};

export default content;
