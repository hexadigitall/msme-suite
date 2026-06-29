import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Find Your",
    headlineSuffix: "Inner Peace",
    description: "Luxurious spa treatments designed to restore, rejuvenate, and revitalize your mind and body.",
    primaryCta: "Book a Treatment",
    secondaryCta: "Explore Services",
  },
  treatmentMenu: {
    heading: "Our Signature Treatments",
    description: "Curated experiences for your well-being",
    items: [
      { name: "Swedish Massage", price: "$90", desc: "Full-body relaxation massage with essential oils." },
      { name: "Deep Tissue", price: "$110", desc: "Targeted muscle release for chronic tension." },
      { name: "Facial Rejuvenation", price: "$95", desc: "Custom facial with serums and microcurrent." },
      { name: "Hot Stone Therapy", price: "$120", desc: "Warm basalt stones placed on key energy points." },
      { name: "Aromatherapy", price: "$85", desc: "Essential oil therapy tailored to your needs." },
      { name: "Body Scrub & Wrap", price: "$105", desc: "Exfoliating scrub followed by a nourishing wrap." },
    ],
  },
  giftCards: {
    heading: "Give the Gift of Relaxation",
    description: "Spa gift cards are perfect for any occasion. Choose from set amounts or create a custom package.",
    amounts: ["$50", "$100", "$150", "$200", "Custom"],
    cta: "Purchase Gift Card",
  },
  onlineBooking: {
    heading: "Book Your Escape",
    description: "Select your treatment, date, and time",
    fields: [
      { label: "Select Treatment", placeholder: "Choose a treatment..." },
      { label: "Choose Date", placeholder: "Pick a date..." },
      { label: "Preferred Time", placeholder: "Select time..." },
    ],
    cta: "Check Availability",
  },
  membershipPlans: {
    heading: "Wellness Membership",
    description: "Make self-care a habit",
    items: [
      { name: "Renew", price: "$79/mo", features: ["1 massage/month", "10% off products", "Free upgrade to 60-min"] },
      { name: "Revive", price: "$129/mo", features: ["2 treatments/month", "1 facial every 2 months", "15% off products", "Free aromatherapy add-on"] },
      { name: "Transcend", price: "$199/mo", features: ["4 treatments/month", "Monthly facial", "20% off all services", "Free hot stone upgrade", "Priority scheduling"] },
    ],
  },
};

export default content;
