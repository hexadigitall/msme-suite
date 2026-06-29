import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Artisan Bakery — Since 1985",
    headline: "Baked Fresh Daily with Love",
    description: "Flaky pastries, artisan breads, and custom celebration cakes made from scratch using time-honored recipes.",
    primaryCta: "Order Online",
    secondaryCta: "Custom Orders",
  },
  gallery: {
    heading: "Our Baked Goods",
    badge: "Featured",
    items: [
      { name: "Croissant" },
      { name: "Sourdough Loaf" },
      { name: "Fruit Tart" },
      { name: "Cinnamon Roll" },
      { name: "Baguette" },
      { name: "Celebration Cake" },
    ],
  },
  customOrders: {
    heading: "Made Just for You",
    description: "Wedding cakes, party platters, corporate gifts — we make it special",
    items: [
      { title: "Celebration Cakes", description: "Custom designed cakes for birthdays, weddings, and anniversaries" },
      { title: "Pastry Platters", description: "Assorted platters for events, offices, and gatherings" },
      { title: "Bread Subscriptions", description: "Weekly or bi-weekly artisan bread deliveries" },
    ],
  },
  weeklySpecials: {
    heading: "This Week's Feature",
    description: "Honey & Almond Croissant — $3.99 (reg. $5.50)",
    cta: "Order Now",
  },
  deliveryInfo: {
    heading: "Delivery Info",
    features: [
      { title: "Local Delivery", description: "Free delivery within 10 miles on orders over $25" },
      { title: "Nationwide Shipping", description: "Carefully packed pastries shipped overnight" },
      { title: "Pickup Available", description: "Order online and pick up at our bakery counter" },
    ],
  },
};

export default content;
