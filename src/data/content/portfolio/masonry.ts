import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Visual Storyteller",
    headline: "Capturing the unseen beauty",
    description: "A curated collection of moments frozen in time. Every frame tells a story waiting to be discovered.",
    primaryCta: "Explore Gallery",
    secondaryCta: "Get in Touch",
  },
  gallery: {
    tags: ["All", "Abstract", "Portrait", "Landscape", "Macro", "Urban"],
    items: [
      { id: 1, title: "Crimson Tide", tag: "Abstract" },
      { id: 2, title: "Urban Solitude", tag: "Urban" },
      { id: 3, title: "Golden Hour", tag: "Landscape" },
      { id: 4, title: "Deep Focus", tag: "Macro" },
      { id: 5, title: "Silent Waters", tag: "Landscape" },
      { id: 6, title: "Neon Nights", tag: "Urban" },
      { id: 7, title: "Vivid Dreams", tag: "Abstract" },
      { id: 8, title: "Street Stories", tag: "Portrait" },
      { id: 9, title: "Frozen Motion", tag: "Macro" },
      { id: 10, title: "Concrete Canvas", tag: "Urban" },
      { id: 11, title: "Wild Bloom", tag: "Abstract" },
      { id: 12, title: "Quiet Morning", tag: "Landscape" },
      { id: 13, title: "Metal & Glass", tag: "Urban" },
      { id: 14, title: "Liquid Light", tag: "Abstract" },
    ],
    loadMoreText: "Load More",
  },
  about: {
    heading: "Seeing the world one frame at a time",
    description: "Through my lens, I explore the intersection of light, shadow, and emotion. Every photograph is an invitation to see the extraordinary in the ordinary.",
    stats: [
      { num: "12K+", label: "Photos Taken" },
      { num: "200+", label: "Projects" },
      { num: "15+", label: "Countries" },
      { num: "8", label: "Awards" },
    ],
  },
};

export default content;
