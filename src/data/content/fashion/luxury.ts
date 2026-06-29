import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    cities: "Paris · Milan · London",
    since: "Since 1924",
    headline: "L'Art de l'Élégance",
    description: "A century of craftsmanship. Each garment, a masterpiece of tailoring and textile innovation, hand-finished in our ateliers.",
    primaryCta: "Discover the Maison",
    secondaryCta: "Book an Appointment",
  },
  collections: {
    heading: "The Art of Making",
    items: [
      { name: "Haute Couture", season: "SS 2026", label: "Bespoke" },
      { name: "Prêt-à-Porter", season: "FW 2025", label: "Ready-to-Wear" },
      { name: "Accessoires", season: "Permanent", label: "Collection" },
    ],
  },
  savoirFaire: {
    heading: "A Century of Craftsmanship",
    description: "In our Parisian atelier, master tailors and artisans continue a tradition of excellence passed down through four generations. Each garment requires a minimum of 60 hours of hand-finishing.",
    primaryCta: "Visit Our Atelier",
    materials: ["Silk from Lyon", "Cashmere from Mongolia", "Linen from Ireland", "Wool from Scotland"],
  },
  services: {
    items: [
      { title: "Bespoke Tailoring", desc: "Personal fittings with our master tailor" },
      { title: "Private Viewings", desc: "Exclusive previews of new collections" },
      { title: "Heritage Repair", desc: "Restoration of vintage pieces" },
      { title: "Concierge", desc: "Dedicated client liaison 24/7" },
    ],
  },
};

export default content;
