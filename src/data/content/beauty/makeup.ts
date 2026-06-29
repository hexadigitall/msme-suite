import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Art of",
    headlineSuffix: "Makeup",
    description: "Professional makeup artistry for every occasion. From natural glow to editorial glam.",
    primaryCta: "Book a Session",
    secondaryCta: "View Portfolio",
  },
  portfolioGallery: {
    heading: "Before & After",
    description: "A glimpse of the transformations",
    items: [
      { name: "Natural Glow", type: "Everyday" },
      { name: "Bridal Elegance", type: "Bridal" },
      { name: "Editorial Edge", type: "Editorial" },
      { name: "Evening Glam", type: "Event" },
      { name: "Soft Romance", type: "Bridal" },
      { name: "Bold & Bright", type: "Editorial" },
    ],
  },
  servicePackages: {
    heading: "Service Packages",
    items: [
      { name: "Natural Look", price: "$85", desc: "Light foundation, brows, mascara, and lip.", features: ["30 min session", "Skin prep", "Custom shade match"] },
      { name: "Full Glam", price: "$150", desc: "Full face with contour, lashes, and bold lip.", features: ["60 min session", "False lashes", "Touch-up kit"] },
      { name: "Editorial", price: "$250", desc: "Avant-garde looks for photoshoots and events.", features: ["90 min session", "Skin prep & prime", "Custom design", "Touch-up kit"] },
    ],
  },
  bridalBookings: {
    heading: "Bridal Makeup Packages",
    description: "Your wedding day deserves artistry that lasts. Includes trial session, day-of application, and touch-up kit.",
    features: [
      { icon: "\uD83D\uDC8D", title: "Bridal Trial", desc: "Pre-wedding consultation and trial look" },
      { icon: "\uD83D\uDC70", title: "Wedding Day", desc: "Full bridal application with touch-ups" },
      { icon: "\uD83D\uDC6F\u200D\u2640\uFE0F", title: "Bridal Party", desc: "Discounted packages for the whole party" },
    ],
    cta: "Inquire About Bridal",
  },
  productList: {
    heading: "Favorites & Essentials",
    items: [
      { name: "Foundation", brand: "Luminous Silk", price: "$52" },
      { name: "Eyeshadow Palette", brand: "Neutral Nudes", price: "$65" },
      { name: "Lip Kit", brand: "Velvet Matte", price: "$28" },
      { name: "Setting Spray", brand: "Lock & Go", price: "$22" },
    ],
  },
};

export default content;
