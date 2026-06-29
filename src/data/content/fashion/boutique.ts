import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    headline: "Made by Hand, Worn with Heart",
    description: "Small-batch pieces crafted in collaboration with independent artisans from around the world. Each stitch tells a story.",
    primaryCta: "Shop the Collection",
    secondaryCta: "Meet the Makers",
  },
  makers: {
    heading: "Meet Our Makers",
    items: [
      { name: "Weaver's Studio", origin: "Rajasthan, India" },
      { name: "Cerro Tan", origin: "Oaxaca, Mexico" },
      { name: "Nordic Wool", origin: "Gotland, Sweden" },
      { name: "Silk Road", origin: "Uzbekistan" },
    ],
  },
  productGrid: {
    heading: "New Arrivals",
    subtitle: "Handpicked pieces, fresh from the workshop",
    items: [
      { name: "Handwoven Scarf", price: "$89" },
      { name: "Embroidered Blouse", price: "$165" },
      { name: "Wool Blend Poncho", price: "$195" },
      { name: "Block Print Dress", price: "$145" },
      { name: "Linen Tote Bag", price: "$55" },
      { name: "Beaded Earrings", price: "$42" },
    ],
  },
  story: {
    heading: "We believe in the beauty of imperfect perfection",
    description: "Every piece in our collection tells a story — of the hands that made it, the traditions that inspired it, and the moments it will accompany.",
  },
  workshop: {
    heading: "Join a Workshop",
    description: "Learn traditional crafting techniques from our artisans",
    cta: "View Schedule",
  },
};

export default content;
