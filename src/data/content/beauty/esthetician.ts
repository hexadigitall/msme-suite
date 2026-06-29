import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Clear Skin",
    headlineSuffix: "Confident You",
    description: "Clinical-grade skincare treatments tailored to your unique complexion. Science-backed results.",
    primaryCta: "Book Consultation",
    secondaryCta: "Our Services",
  },
  serviceCards: {
    heading: "Clinical-Grade Treatments",
    description: "Evidence-based solutions for every skin concern",
    items: [
      { name: "Clinical Facial", price: "$95", desc: "Deep cleansing, extractions, and custom serums." },
      { name: "Chemical Peel", price: "$120", desc: "Medical-grade peel for resurfacing and glow." },
      { name: "Microneedling", price: "$200", desc: "Collagen induction therapy for texture and scars." },
      { name: "Acne Treatment", price: "$85", desc: "Targeted treatment for active breakouts." },
      { name: "LED Therapy", price: "$75", desc: "Light therapy for inflammation and aging." },
      { name: "Dermaplaning", price: "$70", desc: "Gentle exfoliation to remove dead skin and peach fuzz." },
    ],
  },
  productLine: {
    heading: "Professional Skincare Line",
    items: [
      { name: "Gentle Cleanser", price: "$32" },
      { name: "Vitamin C Serum", price: "$58" },
      { name: "Hyaluronic Acid", price: "$48" },
      { name: "Retinol Treatment", price: "$65" },
    ],
  },
  consultationBooking: {
    heading: "Book a Skin Consultation",
    description: "Start with a comprehensive skin analysis. We\u2019ll create a personalized treatment plan just for you.",
    steps: [
      { icon: "\uD83D\uDD0D", title: "Skin Analysis", desc: "Detailed assessment of your skin type and concerns" },
      { icon: "\uD83D\uDCCB", title: "Custom Plan", desc: "Tailored treatment roadmap for your goals" },
      { icon: "\uD83D\uDCAC", title: "Follow-Up", desc: "Ongoing support and plan adjustments" },
    ],
    cta: "Schedule Consultation",
  },
  beforeAfter: {
    heading: "Real Transformations",
    description: "See the difference clinical skincare makes",
    items: [
      { name: "Acne Recovery", duration: "12 weeks" },
      { name: "Hyperpigmentation", duration: "8 weeks" },
      { name: "Fine Lines", duration: "6 weeks" },
    ],
  },
};

export default content;
