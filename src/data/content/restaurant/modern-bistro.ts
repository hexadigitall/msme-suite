import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Now Open \u00B7 Daily 8am\u201310pm",
    headline: "Fresh Flavors, Modern Classics",
    description: "Seasonal ingredients, reimagined dishes, and an atmosphere that turns every meal into a memory. Join us for lunch, dinner, or weekend brunch.",
    primaryCta: "View Our Menu",
    secondaryCta: "Reserve a Table",
    features: ["Vegan Friendly", "Locally Sourced", "Award Winning"],
  },
  menuCategories: {
    heading: "Explore Categories",
    link: { label: "Full Menu", href: "#" },
    items: [
      { name: "Small Plates", items: 8, emoji: "\uD83E\uDD5F", gradient: "from-rose-400 to-pink-500" },
      { name: "Pasta & Grains", items: 6, emoji: "\uD83C\uDF5D", gradient: "from-amber-400 to-orange-500" },
      { name: "Main Courses", items: 9, emoji: "\uD83E\uDD69", gradient: "from-emerald-400 to-teal-500" },
      { name: "Desserts", items: 5, emoji: "\uD83C\uDF70", gradient: "from-violet-400 to-purple-500" },
      { name: "Wine & Cocktails", items: 14, emoji: "\uD83C\uDF77", gradient: "from-rose-400 to-red-500" },
      { name: "Coffee & Tea", items: 7, emoji: "\u2615", gradient: "from-stone-400 to-brown-500" },
    ],
  },
  foodGallery: {
    heading: "A Taste of What We Serve",
    subtitle: "Every dish is a work of art",
    items: [
      "Roasted Beet Salad",
      "Truffle Mushroom Pasta",
      "Grilled Salmon with Herb Butter",
      "Vanilla Panna Cotta",
      "Herb Crusted Rack of Lamb",
      "Citrus Tiramisu",
    ],
  },
  reservations: {
    heading: "Book Your Table",
    description: "Reserve your spot at Modern Bistro. Whether it\u2019s an intimate dinner or a celebration, we\u2019re ready for you.",
    guestOptions: ["2 Guests", "3 Guests", "4 Guests", "5+ Guests"],
    location: "123 Culinary Ave, Food District",
    hours: "Open Mon\u2013Sun \u00B7 8am \u2013 10pm",
    buttonText: "Confirm Reservation",
  },
};

export default content;
