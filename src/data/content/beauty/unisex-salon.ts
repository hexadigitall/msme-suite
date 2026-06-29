import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Style for",
    headlineSuffix: "Everyone",
    description: "A modern unisex salon where every style is welcome. Expert cuts, color, and grooming for all.",
    primaryCta: "Book Appointment",
    secondaryCta: "See Services",
  },
  serviceGrid: {
    heading: "Everything You Need",
    description: "From classic cuts to bold color \u2014 we do it all",
    items: [
      { name: "Haircut", price: "$40+", desc: "Precision cut for any length or style." },
      { name: "Color & Highlights", price: "$90+", desc: "Full color, balayage, highlights, and pastels." },
      { name: "Blowout & Styling", price: "$35+", desc: "Professional blow-dry and styling for any occasion." },
      { name: "Beard Grooming", price: "$25+", desc: "Shape, trim, and oil treatment for a polished look." },
      { name: "Hair Treatments", price: "$30+", desc: "Deep conditioning, keratin, and scalp care." },
      { name: "Kids Cuts", price: "$25+", desc: "Patient, friendly cuts for children of all ages." },
    ],
  },
  teamProfiles: {
    heading: "Meet the Stylists",
    items: [
      { name: "Alex Rivera", title: "Creative Director" },
      { name: "Jordan Kim", title: "Senior Stylist" },
      { name: "Sam Patel", title: "Color Specialist" },
      { name: "Taylor Chen", title: "Barber & Stylist" },
    ],
  },
  pricingList: {
    heading: "Full Price List",
    description: "Quality service at fair, transparent prices",
    items: [
      { name: "Women's Haircut", price: "$45" },
      { name: "Men's Haircut", price: "$35" },
      { name: "Kids Haircut (under 12)", price: "$25" },
      { name: "Full Color", price: "$95" },
      { name: "Balayage", price: "$130" },
      { name: "Highlights (partial)", price: "$80" },
      { name: "Blowout", price: "$35" },
      { name: "Beard Trim", price: "$25" },
      { name: "Deep Conditioning", price: "$30" },
      { name: "Keratin Treatment", price: "$150" },
      { name: "Express Manicure", price: "$25" },
      { name: "Eyebrow Wax", price: "$15" },
    ],
  },
  bookingForm: {
    heading: "Reserve Your Spot",
    description: "Quick and easy online booking. Pick your service, stylist, and time.",
    cta: "Book Now",
  },
};

export default content;
