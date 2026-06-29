import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Meal Prep — Made Easy",
    headline: "Your Week Prepped & Ready",
    description: "Nutritionally balanced, chef-prepared meals delivered weekly. Choose your plan, pick your meals, and enjoy more time for what matters.",
    primaryCta: "View Meal Plans",
    secondaryCta: "How It Works",
  },
  mealPlans: {
    heading: "A Plan for Every Goal",
    description: "Dietitian-designed meals tailored to your lifestyle",
    plans: [
      { name: "Balanced", meals: "5 meals/week", cals: "450-550/meal", price: "$59.99/week" },
      { name: "High Protein", meals: "5 meals/week", cals: "550-650/meal", price: "$64.99/week" },
      { name: "Low Carb", meals: "5 meals/week", cals: "350-450/meal", price: "$62.99/week" },
      { name: "Vegan", meals: "5 meals/week", cals: "400-500/meal", price: "$57.99/week" },
    ],
  },
  subscriptionOptions: {
    heading: "Choose Your Plan",
    tiers: [
      { name: "Weekly", price: "$59.99", freq: "per week", badge: "Flexible", features: ["Pause anytime", "Choose meals weekly", "Free delivery"] },
      { name: "Monthly", price: "$219.99", freq: "per month", badge: "Popular", features: ["Save $20/month", "Priority support", "Free delivery", "Exclusive recipes"] },
      { name: "Quarterly", price: "$599.99", freq: "per quarter", badge: "Best Value", features: ["Save $60", "VIP support", "Free delivery", "Exclusive recipes", "Free shaker bottle"] },
    ],
  },
  weeklyMenu: {
    heading: "This Week's Menu Sample",
    description: "Our menu rotates weekly with 20+ options to choose from",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    meals: [
      { day: "Monday", lunch: "Grilled Chicken Salad", dinner: "Salmon with Quinoa" },
      { day: "Tuesday", lunch: "Turkey Lettuce Wraps", dinner: "Beef Stir Fry" },
      { day: "Wednesday", lunch: "Mediterranean Bowl", dinner: "Baked Cod with Veggies" },
      { day: "Thursday", lunch: "Chicken Buddha Bowl", dinner: "Turkey Meatballs" },
      { day: "Friday", lunch: "Tuna Poke Bowl", dinner: "Grilled Shrimp Skewers" },
    ],
  },
  nutritionInfo: {
    heading: "Built by Dietitians",
    description: "Every meal is crafted to meet nutritional benchmarks",
    facts: [
      { label: "Calories", value: "450-650", note: "per meal depending on plan" },
      { label: "Protein", value: "30-45g", note: "per serving" },
      { label: "Carbs", value: "25-50g", note: "varies by plan" },
      { label: "Fiber", value: "8-12g", note: "per meal" },
    ],
  },
};

export default content;
