import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Farm-Fresh — Seasonal Produce",
    headline: "Taste the Season Nature's Best",
    description: "Locally grown, vine-ripened produce harvested at peak freshness. From our farm partners to your kitchen.",
    primaryCta: "See What's in Season",
    secondaryCta: "Our Farm Partners",
  },
  seasonalProduce: {
    heading: "What's in Season Now",
    items: [
      { name: "Heirloom Tomatoes", season: "Summer" },
      { name: "Asparagus", season: "Spring" },
      { name: "Butternut Squash", season: "Fall" },
      { name: "Citrus Medley", season: "Winter" },
      { name: "Sweet Corn", season: "Summer" },
      { name: "Strawberries", season: "Spring" },
    ],
  },
  weeklyBoxes: {
    heading: "Produce Box Subscriptions",
    description: "Fresh, seasonal produce delivered weekly or bi-weekly",
    boxes: [
      { name: "Starter Box", price: "$24.99", contents: "5-7 seasonal items" },
      { name: "Family Box", price: "$39.99", contents: "10-12 seasonal items" },
      { name: "Premium Box", price: "$54.99", contents: "15+ seasonal items + herbs" },
    ],
  },
  orderForm: {
    heading: "Place Your Order",
  },
  farmPartners: {
    heading: "Meet Our Farm Partners",
    partners: [
      { name: "Green Valley Farm", location: "Sonoma, CA" },
      { name: "Sunrise Orchards", location: "Hood River, OR" },
      { name: "Heritage Acres", location: "Lancaster, PA" },
      { name: "Coastal Greens", location: "Monterey, CA" },
    ],
  },
};

export default content;
