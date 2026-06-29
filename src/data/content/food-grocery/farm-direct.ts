import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Farm Fresh — Direct to You",
    headline: "From Our Fields to Your Table",
    description: "Hand-picked produce, pasture-raised meats, and artisan dairy — delivered straight from our family farm to your doorstep.",
    primaryCta: "Shop Fresh Produce",
    secondaryCta: "Visit the Farm",
    features: ["Organic", "hand-picked", "farm-fresh"],
  },
  produceCatalog: {
    heading: "Fresh from the Harvest",
    items: [
      { name: "Heirloom Tomatoes", price: "$4.99/lb", badge: "Organic" },
      { name: "Organic Kale", price: "$3.49/bunch", badge: "Organic" },
      { name: "Free-Range Eggs", price: "$6.99/dozen", badge: "Organic" },
      { name: "Raw Honey", price: "$12.99/jar", badge: "Organic" },
      { name: "Artisan Cheese", price: "$8.99/block", badge: "Organic" },
      { name: "Pasture-Raised Chicken", price: "$9.99/lb", badge: "Organic" },
    ],
  },
  farmStory: {
    heading: "Cultivating Quality for Three Generations",
    description: "What started as a small family plot has grown into a thriving farm serving over 500 families. We believe in regenerative agriculture, treating the land with respect so it can nourish us in return.",
    stats: [
      { label: "Years Farming", value: "60+" },
      { label: "Families Served", value: "500+" },
      { label: "Acres Organic", value: "120" },
    ],
  },
  deliveryZones: {
    heading: "We Bring the Farm to You",
    zones: [
      { name: "Local Express", radius: "25 mi", fee: "Free", eta: "Same Day" },
      { name: "Metro Area", radius: "50 mi", fee: "$4.99", eta: "Next Day" },
      { name: "Regional", radius: "100 mi", fee: "$9.99", eta: "2-3 Days" },
      { name: "Nationwide", radius: "Continental US", fee: "$14.99", eta: "3-5 Days" },
    ],
  },
  seasonalCalendar: {
    heading: "What's in Season",
    seasons: [
      { name: "Spring", months: "Mar — May", highlights: "Asparagus, Strawberries, Peas" },
      { name: "Summer", months: "Jun — Aug", highlights: "Tomatoes, Corn, Peaches" },
      { name: "Fall", months: "Sep — Nov", highlights: "Pumpkins, Apples, Root Veg" },
      { name: "Winter", months: "Dec — Feb", highlights: "Citrus, Greens, Squash" },
    ],
  },
};

export default content;
