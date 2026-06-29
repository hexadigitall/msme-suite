import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Electronics & Device Repair",
    headline: "We Fix It Right.",
    description: "Expert repair for phones, laptops, tablets, and gadgets. Fast turnaround, fair pricing, backed by warranty.",
    primaryCta: "Book a Repair",
    secondaryCta: "Check Pricing",
    features: ["90-Day Warranty", "Same-Day Repair", "Certified Techs"],
  },
  repairServices: {
    heading: "What We Fix",
    description: "Fast, reliable repairs for all your devices",
    services: [
      { name: "Screen Replacement", description: "Cracked or broken screen repair", price: "$79+", time: "1–2 hrs" },
      { name: "Battery Replacement", description: "New battery for extended life", price: "$49+", time: "1 hr" },
      { name: "Water Damage Repair", description: "Corrosion cleaning & component fix", price: "$99+", time: "24–48 hrs" },
      { name: "Charging Port Fix", description: "Port replacement & cleaning", price: "$59+", time: "1–2 hrs" },
      { name: "Software Issues", description: "OS reinstall, virus removal, setup", price: "$39+", time: "2–4 hrs" },
      { name: "Audio & Speaker Fix", description: "Speaker, mic, and audio jack repair", price: "$45+", time: "1–2 hrs" },
    ],
  },
  turnaround: {
    heading: "Fast Turnaround Times",
    description: "Most repairs completed same day",
    items: [
      { label: "Screen Repairs", time: "1–2 hours" },
      { label: "Battery Swaps", time: "1 hour" },
      { label: "Water Damage", time: "24–48 hours" },
      { label: "Software Fixes", time: "2–4 hours" },
      { label: "Component Repair", time: "24 hours" },
      { label: "Diagnostic", time: "30 min" },
    ],
  },
  warrantyInfo: {
    heading: "We Stand Behind Our Work",
    description: "Every repair comes with our comprehensive warranty and satisfaction guarantee. We fix it right, or we fix it free.",
    items: [
      { title: "Parts Warranty", description: "All replacement parts carry a 90-day warranty against defects" },
      { title: "Labor Guarantee", description: "If the same issue recurs within 30 days, we re-fix for free" },
      { title: "Satisfaction Promise", description: "Not happy with the repair? We'll make it right or refund" },
      { title: "Certified Parts", description: "We use only high-quality, tested replacement components" },
    ],
  },
  bookingForm: {
    heading: "Schedule Your Repair",
    description: "Drop off or mail in — we make it easy",
  },
};

export default content;
