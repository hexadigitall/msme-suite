import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Bold Brows",
    headlineSuffix: "Luscious Lashes",
    description: "Expert brow shaping and lash extensions for a look that speaks volumes. Precision, style, care.",
    primaryCta: "Book Now",
    secondaryCta: "View Services",
  },
  serviceMenu: {
    heading: "Brow & Lash Services",
    description: "Precision treatments for your most expressive feature",
    items: [
      { name: "Brow Shaping", price: "$25", desc: "Waxing, threading, or tweezing for perfect arches." },
      { name: "Brow Lamination", price: "$55", desc: "Tame and set brows in place for a fluffy look." },
      { name: "Microblading", price: "$300", desc: "Semi-permanent hair strokes for natural fullness." },
      { name: "Classic Lashes", price: "$80", desc: "Individual lashes for natural length and volume." },
      { name: "Volume Lashes", price: "$120", desc: "Russian volume technique for dramatic fullness." },
      { name: "Lash Lift & Tint", price: "$65", desc: "Lift, curl, and tint your natural lashes." },
    ],
  },
  portfolioGallery: {
    heading: "Our Work",
    description: "Before and after \u2014 see the difference",
    items: [
      { name: "Natural Brows" },
      { name: "Fluffy Lamination" },
      { name: "Classic Lashes" },
      { name: "Volume Lashes" },
      { name: "Lash Lift" },
      { name: "Microblading" },
    ],
  },
  pricingTable: {
    heading: "Transparent Pricing",
    description: "No surprises, just beautiful results",
    items: [
      { name: "Brow Wax", price: "$18" },
      { name: "Brow Threading", price: "$15" },
      { name: "Brow Tint", price: "$20" },
      { name: "Brow Lamination", price: "$55" },
      { name: "Classic Lashes Full Set", price: "$80" },
      { name: "Classic Lashes Fill", price: "$45" },
      { name: "Volume Lashes Full Set", price: "$120" },
      { name: "Volume Lashes Fill", price: "$65" },
      { name: "Lash Lift & Tint", price: "$65" },
      { name: "Microblading Initial", price: "$300" },
      { name: "Microblading Touch-Up", price: "$150" },
      { name: "Brow & Lash Combo", price: "$100" },
    ],
  },
  quickBooking: {
    heading: "Book in Under a Minute",
    description: "Select your service, pick a time, and we\u2019ll take care of the rest.",
    cta: "Book Appointment",
  },
};

export default content;
