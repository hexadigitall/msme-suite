import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    season: "Spring/Summer 2026",
    issueNo: "Issue No. 12",
    headline: "The New Silhouette",
    description: "Volume, structure, and the art of proportion. The season's definitive looks, captured by Mario Sorrenti.",
    primaryCta: "Explore the Story",
    readTime: "32 min read",
  },
  featuredStory: {
    badge: "Feature Story",
    headline: "The Art of Draping",
    description: "In an era defined by speed, a new generation of designers is slowing down. They're returning to the fundamentals of fabric and form — draping, pleating, and sculpting garments by hand.",
    primaryCta: "Read the Story",
  },
  pullQuote: {
    quote: "Fashion is not something that exists in dresses only. Fashion is in the sky, in the street; fashion has to do with ideas, the way we live, what is happening.",
    author: "Coco Chanel",
    role: "Designer, Founder of Chanel",
  },
  collectionGrid: {
    heading: "Spring/Summer 2026",
    items: [
      { name: "Evening Wear", label: "12 looks" },
      { name: "Day Dressing", label: "18 looks" },
      { name: "Tailoring", label: "14 looks" },
      { name: "Accessories", label: "24 pieces" },
    ],
  },
  picks: {
    badge: "Editor's Pick",
    heading: "The Season's Finest",
    items: [
      { name: "Structured Shoulder Blazer", price: "$1,890", designer: "Maison Laurent" },
      { name: "Pleated Midi Dress", price: "$1,450", designer: "Aurora Studio" },
      { name: "Wide-Leg Trousers", price: "$980", designer: "Studio Nino" },
    ],
  },
};

export default content;
