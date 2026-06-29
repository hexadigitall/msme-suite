import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Wholesale Clothing Supplier",
    headline: "Stock Your Store in Bulk",
    description: "Premium wholesale clothing with unbeatable bulk pricing. Thousands of styles, all sizes, ready to ship.",
    primaryCta: "Browse Catalog",
    secondaryCta: "Request Quote",
    features: ["500+ Styles", "All Sizes Available", "Bulk Discounts"],
  },
  catalog: {
    heading: "Browse by Category",
    description: "Curated collections for every retail need",
    items: [
      { name: "T-Shirts & Tops", items: "48 styles" },
      { name: "Pants & Jeans", items: "36 styles" },
      { name: "Outerwear", items: "28 styles" },
      { name: "Activewear", items: "32 styles" },
      { name: "Formal Wear", items: "24 styles" },
      { name: "Accessories", items: "42 styles" },
    ],
  },
  bulkPricing: {
    heading: "Tiered Pricing for Every Buyer",
    description: "The more you buy, the more you save",
    tiers: [
      { tier: "Starter", qty: "50–200 pcs", discount: "5% off", price: "$12.50/pc" },
      { tier: "Business", qty: "201–500 pcs", discount: "12% off", price: "$10.80/pc" },
      { tier: "Enterprise", qty: "501–2000 pcs", discount: "20% off", price: "$9.20/pc" },
      { tier: "Wholesale Pro", qty: "2000+ pcs", discount: "Custom pricing", price: "Contact us" },
    ],
  },
  sizeChart: {
    heading: "Accurate Sizing for Every Fit",
    description: "Standardized measurements across all our products",
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    measurements: [
      { label: "Tops (Chest)", values: ["34″", "36″", "38″", "40″", "43″", "46″", "49″"] },
      { label: "Waist (Pants)", values: ["26″", "28″", "30″", "32″", "34″", "37″", "40″"] },
      { label: "Inseam", values: ["30″", "30″", "31″", "31″", "32″", "32″", "33″"] },
    ],
  },
  orderInquiry: {
    heading: "Submit an Order Inquiry",
    description: "Tell us what you need and we'll get back within 24 hours",
  },
};

export default content;
