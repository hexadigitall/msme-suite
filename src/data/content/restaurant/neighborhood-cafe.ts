import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Your Neighborhood Spot \u00B7 Open Daily",
    headline: "Good Vibes, Great Coffee",
    description: "Where friends meet, ideas brew, and every cup is made with care. Your daily ritual starts here.",
    primaryCta: "Order Online",
    secondaryCta: "View Menu",
    features: ["Free Wi-Fi", "Pet Friendly", "Plant-Based Options"],
  },
  dailySpecials: {
    heading: "Today's Fresh Picks",
    items: [
      { name: "Avocado & Smash", desc: "Sourdough, avocado, cherry tomato, microgreens", price: "$14" },
      { name: "Honey Lavender Latte", desc: "Espresso, oat milk, lavender honey", price: "$7" },
      { name: "Truffle Mushroom Toast", desc: "Wild mushrooms, truffle oil, parmesan", price: "$16" },
      { name: "Berry A\u00E7a\u00ED Bowl", desc: "A\u00E7a\u00ED, granola, seasonal berries, honey drizzle", price: "$13" },
      { name: "Cold Brew Float", desc: "Nitro cold brew, vanilla ice cream, cocoa", price: "$9" },
      { name: "Fig & Goat Cheese Salad", desc: "Mixed greens, fig, goat cheese, balsamic", price: "$15" },
    ],
  },
  instagramFeed: {
    heading: "From Our Feed",
    posts: [
      { emoji: "\u2615", label: "Morning Brew" },
      { emoji: "\uD83E\uDD50", label: "Fresh Pastries" },
      { emoji: "\uD83C\uDF38", label: "Garden Bloom" },
      { emoji: "\uD83E\uDD57", label: "Healthy Bowls" },
      { emoji: "\uD83C\uDFB5", label: "Live Music" },
      { emoji: "\uD83D\uDCF8", label: "Cafe Corner" },
      { emoji: "\uD83E\uDDC1", label: "Sweet Treats" },
      { emoji: "\uD83C\uDF3F", label: "Plant Wall" },
    ],
  },
  loyaltyProgram: {
    heading: "Your 10th Cup is on Us",
    description: "Join our loyalty program and earn rewards with every visit. It's our way of saying thank you for being part of the neighborhood.",
    steps: [
      { step: "01", title: "Sign Up Free", desc: "Download our app or grab a card in-store" },
      { step: "02", title: "Earn Points", desc: "Every dollar spent = 10 points" },
      { step: "03", title: "Redeem Rewards", desc: "Free drinks, pastries, and exclusive perks" },
    ],
    cta: "Join Free Today",
  },
};

export default content;
