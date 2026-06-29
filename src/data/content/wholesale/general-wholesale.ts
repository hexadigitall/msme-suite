import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Everything Wholesale",
    headline: "Everything Wholesale Under One Roof",
    description: "From electronics to home goods — shop thousands of wholesale products with competitive pricing and low MOQs.",
    primaryCta: "Shop Categories",
    secondaryCta: "B2B Login",
    tags: ["10K+ Products", "Low MOQ", "B2B Portal"],
  },
  categoryCards: {
    badge: "Categories",
    title: "Explore Product Categories",
    description: "Thousands of products across diverse wholesale categories",
    viewAllText: "View All →",
    items: [
      { name: "Electronics", desc: "Gadgets, accessories, components", count: "2,400+ products" },
      { name: "Home & Living", desc: "Furniture, decor, kitchenware", count: "1,800+ products" },
      { name: "Fashion", desc: "Apparel, accessories, footwear", count: "3,200+ products" },
      { name: "Beauty", desc: "Skincare, cosmetics, wellness", count: "1,500+ products" },
      { name: "Office Supply", desc: "Stationery, equipment, furniture", count: "950+ products" },
      { name: "Sports & Outdoors", desc: "Equipment, gear, activewear", count: "1,100+ products" },
    ],
  },
  wholesalePricing: {
    badge: "Pricing",
    title: "Transparent Wholesale Pricing",
    description: "See the real wholesale price — no hidden fees",
    headers: ["Product", "Wholesale Price", "Retail Value", "Min Order"],
    items: [
      { product: "Bluetooth Earbuds", wholesale: "$8.50", retail: "$24.99", moq: "50 pcs" },
      { product: "Stainless Water Bottle", wholesale: "$4.20", retail: "$14.99", moq: "100 pcs" },
      { product: "Cotton Tote Bag", wholesale: "$2.80", retail: "$9.99", moq: "200 pcs" },
      { product: "Phone Case (Universal)", wholesale: "$3.50", retail: "$12.99", moq: "100 pcs" },
      { product: "LED Desk Lamp", wholesale: "$7.90", retail: "$22.99", moq: "50 pcs" },
      { product: "Yoga Mat", wholesale: "$6.40", retail: "$19.99", moq: "100 pcs" },
    ],
  },
  moqSection: {
    badge: "MOQ",
    title: "Minimum Order Quantities",
    description: "We keep our MOQs low so small businesses can compete. Need less? Contact us for sample options.",
    features: ["Low minimums across all categories", "Sample orders available", "Tiered pricing for volume", "No membership fees"],
    items: [
      { label: "Standard Products", qty: "50 pcs", note: "Most categories" },
      { label: "Premium Products", qty: "25 pcs", note: "Higher value items" },
      { label: "Custom Orders", qty: "Varies", note: "Contact for details" },
      { label: "Sample Orders", qty: "1\u20135 pcs", note: "Full price + shipping" },
    ],
  },
  b2bSignup: {
    badge: "B2B Portal",
    title: "Create Your B2B Account",
    description: "Unlock wholesale pricing, bulk ordering, and account management",
    cta: "Create B2B Account",
    textareaPlaceholder: "Tell us about your business...",
  },
};

export default content;
