import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Since 1998 \u00B7 Come as You Are",
    headline: "Where the Hearth Gathers",
    description: "Warm fires, hearty meals, and the kind of hospitality that feels like home. Welcome to the table.",
    primaryCta: "View the Menu",
    secondaryCta: "Make a Reservation",
  },
  chalkboardMenu: {
    heading: "Tonight's Offerings",
    subtitle: "Fresh from the kitchen \u00B7 made from scratch",
    items: [
      { name: "Braised Short Rib", desc: "Red wine braised, root vegetables, herb gremolata", price: "$32" },
      { name: "Cast Iron Chicken", desc: "Free-range, roasted garlic mash, pan jus", price: "$26" },
      { name: "Wild Mushroom Pie", desc: "Foraged mushrooms, thyme, flaky butter crust", price: "$24" },
      { name: "Smoked Brisket", desc: "12-hour hickory smoked, house BBQ, pickled slaw", price: "$28" },
      { name: "Herb Crusted Cod", desc: "Local catch, brown butter, seasonal vegetables", price: "$30" },
      { name: "Root Vegetable Tagine", desc: "Saffron, preserved lemon, couscous", price: "$22" },
    ],
  },
  seasonalSpecials: {
    heading: "What's Fresh This Season",
    items: [
      { name: "Spring Asparagus Soup", badge: "Seasonal" },
      { name: "Roasted Beet & Goat Cheese", badge: "New" },
      { name: "Apple Cider Glazed Pork", badge: "Chef's Pick" },
      { name: "Maple Pecan Tart", badge: "Dessert Special" },
    ],
  },
  eventsCalendar: {
    heading: "Weekly Gatherings",
    subtitle: "Something special every night",
    events: [
      { day: "Mon", title: "Acoustic Night", desc: "Live folk music \u00B7 7pm" },
      { day: "Wed", title: "Wine Tasting", desc: "Curated flights \u00B7 6pm" },
      { day: "Fri", title: "Family Feast", desc: "All-you-can-enjoy \u00B7 5pm" },
      { day: "Sun", title: "Sunday Roast", desc: "Traditional carve \u00B7 12pm" },
    ],
  },
};

export default content;
