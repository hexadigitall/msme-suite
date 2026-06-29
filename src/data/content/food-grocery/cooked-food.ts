import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Home-Cooked — Delivered",
    headline: "Freshly Cooked Ready to Eat",
    description: "Wholesome, home-style meals cooked fresh daily and delivered in portion sizes that suit your appetite.",
    primaryCta: "View Today's Menu",
    secondaryCta: "How It Works",
  },
  dailyMenu: {
    heading: "Today's Selection",
    items: [
      { name: "Butter Chicken", price: "$12.99", description: "Creamy tomato curry with tender chicken", badge: "Today" },
      { name: "Vegetable Biryani", price: "$10.99", description: "Fragrant basmati rice with seasonal veggies", badge: "Today" },
      { name: "Grilled Salmon", price: "$15.99", description: "Herb-crusted salmon with lemon butter sauce", badge: "Today" },
      { name: "Pasta Primavera", price: "$11.49", description: "Fresh vegetables in a garlic olive oil sauce", badge: "Today" },
      { name: "Miso Ramen", price: "$13.49", description: "Rich miso broth with noodles and soft egg", badge: "Today" },
      { name: "Beef Stir Fry", price: "$14.49", description: "Sliced beef with wok-fried vegetables", badge: "Today" },
    ],
  },
  portionSizes: {
    heading: "Choose Your Size",
    sizes: [
      { name: "Regular", serves: "1 person", cals: "450-550", price: "Standard" },
      { name: "Large", serves: "1-2 people", cals: "650-800", price: "+$3.00" },
      { name: "Family", serves: "3-4 people", cals: "1300-1600", price: "+$8.00" },
      { name: "Party", serves: "6-8 people", cals: "2600-3200", price: "+$15.00" },
    ],
  },
  orderForm: {
    heading: "Order Your Meals",
  },
  deliveryZones: {
    heading: "We Deliver to You",
    zones: [
      { name: "Downtown", radius: "0-5 mi", fee: "Free", eta: "30-45 min" },
      { name: "Urban", radius: "5-10 mi", fee: "$2.99", eta: "45-60 min" },
      { name: "Suburban", radius: "10-20 mi", fee: "$5.99", eta: "60-90 min" },
      { name: "Extended", radius: "20-35 mi", fee: "$9.99", eta: "90-120 min" },
    ],
  },
};

export default content;
