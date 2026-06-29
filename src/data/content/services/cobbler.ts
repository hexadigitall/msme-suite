import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Cobbler & Shoe Repair — Since 1985",
    headline: "Shoes Restored Craft Preserved",
    description: "Expert shoe repair, restoration, and custom craftsmanship. Quality work with convenient pickup and delivery.",
    primaryCta: "Book a Repair",
    secondaryCta: "Schedule Pickup",
    features: ["5,000+ Repairs", "4.9★ Rating", "40 Years"],
  },
  serviceMenu: {
    heading: "Repair Services",
    description: "Expert craftsmanship for every type of footwear",
    services: [
      { name: "Sole Replacement", description: "Full or partial sole replacement with premium materials", price: "From $35" },
      { name: "Heel Repair", description: "Heel tip replacement, block repair, and reinforcement", price: "From $15" },
      { name: "Stitching & Seams", description: "Re-stitching, seam repair, and reinforcement", price: "From $20" },
      { name: "Leather Restoration", description: "Clean, condition, and restore leather shoes and bags", price: "From $45" },
      { name: "Zipper Replacement", description: "Replace broken zippers on boots and shoes", price: "From $25" },
      { name: "Custom Fit", description: "Stretching, sizing adjustments, and custom orthotics", price: "From $30" },
    ],
  },
  portfolioGallery: {
    heading: "Before & After",
    description: "See the difference our craftsmanship makes",
    items: [
      { title: "Oxford Revival", description: "Full restoration — vintage oxfords" },
      { title: "Boot Resole", description: "Heavy-duty work boot resoling" },
      { title: "Leather Tote", description: "Leather bag restoration" },
      { title: "Sneaker Refresh", description: "Clean and restore sneakers" },
    ],
  },
  pricing: {
    heading: "Transparent Pricing",
    description: "No hidden fees — pay only for the work you need",
    items: [
      { service: "Sole Replacement (Full)", price: "$45–$65" },
      { service: "Sole Replacement (Half)", price: "$30–$40" },
      { service: "Heel Tip Replacement", price: "$15–$20" },
      { service: "Heel Block Repair", price: "$20–$30" },
      { service: "Stitching Repair", price: "$20–$35" },
      { service: "Leather Restoration", price: "$45–$80" },
      { service: "Zipper Replacement", price: "$25–$45" },
      { service: "Shoe Stretching", price: "$20–$30" },
    ],
  },
  pickupDelivery: {
    heading: "Pickup & Delivery",
    description: "Don't have time to visit our shop? We'll pick up your shoes and deliver them back — good as new.",
    features: ["Free pickup within 5 miles", "48-hour turnaround available", "Contactless drop-off & delivery", "Track your repair status online"],
  },
};

export default content;
