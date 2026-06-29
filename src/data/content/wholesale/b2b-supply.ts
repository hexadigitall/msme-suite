import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Enterprise Supply Solutions",
    headline: "Partners in Supply Chain",
    description: "Corporate-grade supply chain management with contract pricing, bulk ordering, and a dedicated account portal.",
    primaryCta: "Request Access",
    secondaryCta: "Client Login",
    tags: ["500+ Corporate Clients", "99.9% Uptime", "24/7 Support"],
  },
  corporateAccounts: {
    badge: "Corporate Accounts",
    title: "Built for Enterprise",
    description: "Everything your procurement team needs",
    learnMoreText: "Learn More →",
    items: [
      { name: "Dedicated Account Manager", desc: "Your single point of contact for everything" },
      { name: "Custom Catalog", desc: "Curated products at your negotiated prices" },
      { name: "Automated Reordering", desc: "Smart inventory triggers and auto-fulfillment" },
      { name: "Real-time Analytics", desc: "Dashboard with spend, usage, and forecasts" },
    ],
  },
  contractPricing: {
    badge: "Contract Pricing",
    title: "Tiered Contract Plans",
    description: "Commitment-based pricing that rewards scale",
    cta: "Get Started",
    tiers: [
      { tier: "Starter", commitment: "Annual contract under $50K", discount: "Up to 5%", support: "Email support", badge: "" },
      { tier: "Business", commitment: "Annual contract $50K\u2013$250K", discount: "Up to 12%", support: "Priority email & phone", badge: "Popular" },
      { tier: "Enterprise", commitment: "Annual contract $250K+", discount: "Custom pricing", support: "Dedicated account manager", badge: "Best Value" },
    ],
  },
  bulkOrdering: {
    badge: "Bulk Ordering",
    title: "Streamlined Bulk Ordering",
    description: "From purchase order to delivery in four simple steps",
    steps: [
      { step: "01", title: "Submit PO", desc: "Upload your purchase order or use our smart ordering system" },
      { step: "02", title: "Smart Approval", desc: "Automated approval routing based on your budget rules" },
      { step: "03", title: "Fulfillment", desc: "Warehouse picks, packs, and ships within 24 hours" },
      { step: "04", title: "Track & Receive", desc: "Real-time tracking, delivery confirmation, and receipts" },
    ],
  },
  accountPortal: {
    badge: "Account Portal",
    title: "Your Dedicated Portal",
    description: "Manage everything in one place — view contract pricing, track orders, download invoices, and communicate with your account manager.",
    cta: "Request Portal Access",
    features: ["Real-time inventory visibility", "Order history & reordering", "Invoice management & payment", "Multi-user account access"],
  },
};

export default content;
