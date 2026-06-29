import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Classic Cuts",
    headlineSuffix: "Timeless Style",
    description: "Where tradition meets precision. Walk in, sit down, and leave looking your best.",
    primaryCta: "Book Appointment",
    secondaryCta: "View Services",
  },
  serviceMenu: {
    heading: "Traditional Services, Modern Precision",
    items: [
      { name: "Classic Haircut", price: "$35", desc: "Scissors and clipper cut with hot towel finish." },
      { name: "Beard Trim", price: "$25", desc: "Shape and detail with straight razor finish." },
      { name: "Hot Shave", price: "$40", desc: "Traditional straight razor shave with steam towels." },
      { name: "Hair & Beard Combo", price: "$55", desc: "Full haircut + beard trim at a discounted rate." },
      { name: "Royal Package", price: "$80", desc: "Haircut, beard trim, hot shave, and facial." },
      { name: "Kids Cut", price: "$20", desc: "Friendly, patient service for children under 12." },
    ],
  },
  barberProfiles: {
    heading: "Your Craft, Their Hands",
    items: [
      { name: "Frank Moretti", title: "Master Barber" },
      { name: "David Kim", title: "Traditional Cutter" },
      { name: "Marcus Webb", title: "Beard Specialist" },
      { name: "Tom\u00e1s Rivera", title: "Apprentice Barber" },
    ],
  },
  walkInBooking: {
    heading: "Book Online or Just Drop By",
    description: "We accommodate walk-ins daily. Book online to secure your preferred time.",
    hours: "Mon\u2013Sat \u00b7 9am\u20137pm",
    cta: "Book Now",
  },
  membershipPlans: {
    heading: "Join the Club",
    description: "Save on every visit with a membership plan",
    items: [
      { name: "Starter", price: "$35/mo", desc: "1 haircut per month", features: ["Haircut", "Hot towel", "10% off products"] },
      { name: "Standard", price: "$60/mo", desc: "2 haircuts per month", features: ["2 haircuts", "Beard trim", "Hot towel", "15% off products"] },
      { name: "Premium", price: "$90/mo", desc: "Unlimited cuts", features: ["Unlimited haircuts", "Unlimited beard trims", "Hot shave monthly", "20% off products", "Priority booking"] },
    ],
  },
};

export default content;
