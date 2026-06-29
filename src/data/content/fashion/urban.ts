import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Drop 004 — Limited Release",
    headline: "Concrete Jungle",
    description: "Where the street meets the runway. Utility-driven design for the unfiltered few.",
    primaryCta: "Shop Drop",
    secondaryCta: "Lookbook",
  },
  drops: {
    heading: "Drop 004",
    subtitle: "Limited pieces — no restocks",
    items: [
      { name: "Oversized Parka", price: "$320" },
      { name: "Cargo Pant", price: "$195" },
      { name: "Graphic Tee", price: "$65" },
      { name: "Utility Vest", price: "$145" },
      { name: "Tactical Sneaker", price: "$220" },
      { name: "Mesh Jersey", price: "$95" },
    ],
  },
  values: {
    items: [
      { label: "Utility First", desc: "Every piece serves a purpose" },
      { label: "Limited Drops", desc: "Once it's gone, it's gone" },
      { label: "Built Tough", desc: "Ripstop, reinforced, field-tested" },
      { label: "Free Shipping", desc: "On all orders over $150" },
    ],
  },
};

export default content;
