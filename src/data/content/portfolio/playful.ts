import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Creative Studio",
    headline: "Color outside the lines",
    description: "We bring joy to design through bold colors, playful shapes, and unexpected delight.",
    primaryCta: "See Our Work",
    secondaryCta: "Say Hello",
  },
  projectGrid: {
    heading: "Things We've Made",
    items: [
      { title: "Bubblegum", tag: "Branding" },
      { title: "Sunblast", tag: "Illustration" },
      { title: "Zigzag", tag: "Animation" },
      { title: "Popcorn", tag: "UI/UX" },
      { title: "Sprinkle", tag: "Branding" },
      { title: "Cosmic", tag: "Illustration" },
    ],
  },
  skills: {
    heading: "Skills & Superpowers",
    items: [
      { label: "Brand Design", level: 92 },
      { label: "Illustration", level: 88 },
      { label: "Animation", level: 78 },
      { label: "UI/UX", level: 85 },
    ],
  },
  funFacts: {
    heading: "Fun Facts",
    subtitle: "The quirky side of our studio",
    items: [
      { fact: "We drink 8 cups of coffee per day", stat: "2,920/yr" },
      { fact: "Our playlists have 400+ followers", stat: "400+" },
      { fact: "Clients in 12 countries worldwide", stat: "12" },
      { fact: "We celebrate every project launch with cake", stat: "🎉" },
    ],
  },
};

export default content;
