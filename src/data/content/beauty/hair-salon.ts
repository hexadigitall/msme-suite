import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Your Hair",
    headlineSuffix: "Your Crown",
    description: "Premium haircare and styling services tailored to your unique look. Book with our award-winning stylists.",
    primaryCta: "Book Appointment",
    secondaryCta: "Our Services",
  },
  serviceMenu: {
    heading: "Expert Care, Every Visit",
    description: "Discover our full range of salon services",
    items: [
      { name: "Haircut & Styling", price: "$65+", desc: "Precision cut tailored to your face shape and lifestyle." },
      { name: "Color & Highlights", price: "$120+", desc: "Full color, balayage, highlights, and creative color." },
      { name: "Blowout & Finish", price: "$45+", desc: "Sleek blowouts, curls, and formal styling." },
      { name: "Hair Treatment", price: "$35+", desc: "Deep conditioning, keratin, and scalp treatments." },
      { name: "Bridal Package", price: "$250+", desc: "Full bridal hair consultation, trial, and day-of styling." },
      { name: "Extensions", price: "$200+", desc: "Tape-in, clip-in, and fusion extensions." },
    ],
  },
  stylistPortfolio: {
    heading: "Meet Your Stylists",
    items: [
      { name: "Sophie Laurent", title: "Master Stylist" },
      { name: "Marcus Chen", title: "Color Specialist" },
      { name: "Aria Patel", title: "Creative Director" },
      { name: "James Okafor", title: "Barber & Stylist" },
    ],
  },
  onlineBooking: {
    heading: "Book Your Appointment Online",
    description: "Choose your service, pick a stylist, and select a time that works for you. Instant confirmation.",
    steps: ["Choose Service", "Pick Stylist", "Select Time", "Confirm & Go"],
    cta: "Book Now",
  },
  productShop: {
    heading: "Professional Products",
    items: [
      { name: "Volumizing Shampoo", price: "$28" },
      { name: "Repair Conditioner", price: "$32" },
      { name: "Styling Cream", price: "$24" },
      { name: "Hair Oil Serum", price: "$36" },
    ],
  },
};

export default content;
