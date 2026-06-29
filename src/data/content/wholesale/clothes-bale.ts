import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Clothes in Bale — Import & Wholesale",
    headline: "Discover the Treasure in Every Bale",
    description: "Premium graded clothing bales sourced globally. Grade A, B, and C options for every budget and market.",
    primaryCta: "Explore Bales",
    secondaryCta: "Order Now",
    features: ["Grade A Quality", "Global Sourcing", "Best Prices"],
  },
  baleTypes: {
    heading: "Choose Your Grade",
    description: "Every bale is hand-sorted and graded for quality assurance",
    types: [
      { grade: "Grade A", description: "Premium quality — brand names, minimal wear, sorted by type", price: "$2.50/kg", weight: "45–50 kg", tag: "Best Value" },
      { grade: "Grade B", description: "Good quality — mixed labels, gentle wear, assorted types", price: "$1.80/kg", weight: "45–50 kg", tag: "Popular" },
      { grade: "Grade C", description: "Budget-friendly — mixed quality, unsorted, great for recycling", price: "$1.10/kg", weight: "50–55 kg", tag: "Economy" },
    ],
  },
  pricingTable: {
    heading: "Pricing Per Bale",
    description: "Volume discounts available for bulk orders",
    rows: [
      { qty: "1–5 bales", priceA: "$2.50/kg", priceB: "$1.80/kg", priceC: "$1.10/kg" },
      { qty: "6–15 bales", priceA: "$2.30/kg", priceB: "$1.65/kg", priceC: "$1.00/kg" },
      { qty: "16–30 bales", priceA: "$2.10/kg", priceB: "$1.50/kg", priceC: "$0.90/kg" },
      { qty: "30+ bales", priceA: "Contact us", priceB: "Contact us", priceC: "Contact us" },
    ],
  },
  contentsPreview: {
    heading: "Typical Bale Contents",
    description: "Estimated composition of a standard Grade A bale",
    items: [
      { type: "T-Shirts", percent: "35%" },
      { type: "Polo Shirts", percent: "20%" },
      { type: "Jeans & Pants", percent: "18%" },
      { type: "Jackets & Hoodies", percent: "12%" },
      { type: "Shorts & Skirts", percent: "10%" },
      { type: "Other Items", percent: "5%" },
    ],
  },
  orderForm: {
    heading: "Place Your Order",
    description: "Fill out the form below and our team will confirm availability",
  },
};

export default content;
