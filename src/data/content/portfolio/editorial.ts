import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Design & Strategy Studio",
    headline: "Stories that build brands",
    description: "We partner with founders and teams to craft brands that connect. Every project is a story waiting to be told.",
    primaryCta: "Read Case Studies",
    secondaryCta: "Start a Project",
  },
  caseStudies: {
    heading: "Recent Work",
    items: [
      { title: "Bloom Identity", client: "Bloom Cosmetics", tag: "Branding", year: "2026", result: "240% engagement increase", quote: "They didn't just design our brand—they told our story.", author: "Sarah Chen, Founder" },
      { title: "Tide Platform", client: "Tide Finance", tag: "UI/UX", year: "2025", result: "3.2x user retention", quote: "The research phase was the most thorough I've ever seen.", author: "Marcus Lee, CPO" },
      { title: "Verde Campaign", client: "Verde Foods", tag: "Campaign", year: "2025", result: "180% sales growth", quote: "A campaign that actually understood our mission.", author: "Ana Martinez, CMO" },
      { title: "Wavelength App", client: "Wavelength Inc.", tag: "Product", year: "2024", result: "4.8 app store rating", quote: "They turned our vision into something extraordinary.", author: "David Kim, CEO" },
    ],
  },
  process: {
    heading: "The Process",
    subtitle: "From discovery to launch — a proven approach",
    items: [
      { phase: "Discovery", desc: "Research, interviews, competitive audit", duration: "1-2 weeks" },
      { phase: "Strategy", desc: "Information architecture, user flows, wireframes", duration: "2-3 weeks" },
      { phase: "Design", desc: "Visual identity, UI design, prototypes", duration: "3-4 weeks" },
      { phase: "Deliver", desc: "Development handoff, QA, launch support", duration: "2-3 weeks" },
    ],
  },
  clientQuotes: {
    heading: "Client Voices",
    items: [
      { text: "They didn't just design our brand—they understood our soul. The process was transformative.", author: "Sarah Chen", role: "Founder, Bloom Cosmetics" },
      { text: "The most collaborative agency we've ever worked with. Every decision was backed by research.", author: "Marcus Lee", role: "CPO, Tide Finance" },
      { text: "Our sales doubled after the rebrand. But more importantly, our team feels proud of our brand again.", author: "Ana Martinez", role: "CMO, Verde Foods" },
    ],
  },
};

export default content;
