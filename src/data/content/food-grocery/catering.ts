import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Premium Catering Services",
    headline: "Exceptional Events Extraordinary Flavors",
    description: "Full-service catering for weddings, corporate events, and private celebrations. Custom menus crafted to impress.",
    primaryCta: "View Packages",
    secondaryCta: "Book a Consultation",
  },
  menuPackages: {
    heading: "Packages for Every Occasion",
    eventTypes: ["All", "Wedding", "Corporate", "Private Party", "Festival"],
    packages: [
      { name: "Silver", eventType: "Corporate", price: "From $45/pp", description: "3-course plated or buffet" },
      { name: "Gold", eventType: "Wedding", price: "From $75/pp", description: "5-course with hors d'oeuvres" },
      { name: "Platinum", eventType: "Private Party", price: "From $110/pp", description: "Full custom menu + bar" },
      { name: "Diamond", eventType: "Festival", price: "From $150/pp", description: "Multi-station gourmet experience" },
      { name: "Executive", eventType: "Corporate", price: "From $55/pp", description: "Working lunch or cocktail reception" },
      { name: "Grand", eventType: "Wedding", price: "From $95/pp", description: "Full-service plated dinner + late night" },
    ],
  },
  clientGallery: {
    heading: "Past Events",
    badge: "Event",
    items: [
      { name: "Grand Ballroom Wedding" },
      { name: "Corporate Gala" },
      { name: "Garden Party" },
      { name: "Rooftop Reception" },
      { name: "Holiday Banquet" },
      { name: "Intimate Dinner" },
    ],
  },
  bookingForm: {
    heading: "Book Your Event",
    description: "Tell us about your event and we'll craft the perfect menu",
  },
};

export default content;
