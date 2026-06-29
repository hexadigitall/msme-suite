import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Nail Art",
    headlineSuffix: "Reimagined",
    description: "Creative nail art, flawless manicures, and the season\u2019s hottest colors.",
    primaryCta: "Book Manicure",
    secondaryCta: "View Gallery",
  },
  nailArtGallery: {
    heading: "Nail Art Gallery",
    description: "Inspiration for your next look",
    items: [
      { name: "Floral Designs" },
      { name: "French Tips" },
      { name: "Geometric Art" },
      { name: "Gradient Ombre" },
      { name: "Crystal Embellished" },
      { name: "Minimal Lines" },
    ],
  },
  serviceMenu: {
    heading: "Our Menu",
    items: [
      { name: "Classic Manicure", price: "$30", desc: "Nail shaping, cuticle care, and polish." },
      { name: "Gel Manicure", price: "$45", desc: "Long-lasting gel polish with any color." },
      { name: "Pedicure", price: "$40", desc: "Full foot care with scrub and massage." },
      { name: "Nail Art", price: "$15+", desc: "Custom designs, gems, and hand-painted art." },
      { name: "Acrylic Set", price: "$55", desc: "Full acrylic set with custom shaping." },
      { name: "Dip Powder", price: "$50", desc: "Durable dip powder application." },
    ],
  },
  membershipPlans: {
    heading: "Nail Lovers Club",
    description: "Always have perfect nails",
    items: [
      { name: "Glossy", price: "$30/mo", features: ["1 manicure/month", "10% off extra services", "Free color change"] },
      { name: "Shine", price: "$55/mo", features: ["2 manicures/month", "1 pedicure/month", "15% off extra services", "Free nail art add-on"] },
      { name: "Diamond", price: "$80/mo", features: ["Unlimited manicures", "2 pedicures/month", "20% off all services", "Free nail art", "Priority booking"] },
    ],
  },
};

export default content;
