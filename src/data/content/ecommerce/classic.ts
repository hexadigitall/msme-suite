import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Spring Collection 2026",
    headline: "Timeless Modern Classics",
    description: "Curated essentials that transcend seasons. Quality fabrics, impeccable tailoring, and enduring style.",
    primaryCta: "Shop Women",
    secondaryCta: "Shop Men",
  },
  shopByCategory: {
    heading: "Shop by Category",
    subtitle: "Explore our carefully curated collections",
    categories: ["Women", "Men", "Kids", "Sale"],
    items: [
      { name: "Merino Wool Sweater", price: "$189", badge: "New" },
      { name: "Slim Fit Chinos", price: "$98", badge: null },
      { name: "Leather Crossbody", price: "$245", badge: "Best Seller" },
      { name: "Cashmere Blend Coat", price: "$450", badge: null },
      { name: "Oxford Button-Down", price: "$120", badge: "New" },
      { name: "Tailored Blazer", price: "$380", badge: null },
      { name: "Italian Loafers", price: "$295", badge: "Limited" },
      { name: "Silk Tie Set", price: "$85", badge: null },
    ],
  },
  testimonials: {
    heading: "Trusted by Thousands",
    subtitle: "Hear from our community of style-conscious customers",
    items: [
      { name: "Sarah K.", role: "Regular Customer", text: "Quality speaks for itself. Every piece feels thoughtfully crafted." },
      { name: "James M.", role: "Fashion Blogger", text: "My go-to for timeless staples. The tailoring is impeccable." },
      { name: "Emma L.", role: "Style Consultant", text: "ClassicShop delivers on style and durability every single time." },
    ],
  },
  features: {
    items: [
      { label: "Free Shipping", desc: "On orders over $150" },
      { label: "Easy Returns", desc: "30-day hassle-free returns" },
      { label: "Secure Checkout", desc: "SSL encrypted payments" },
      { label: "Gift Wrapping", desc: "Complimentary premium wrapping" },
    ],
  },
};

export default content;
