import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Dry Cleaning & Laundry Service",
    headline: "Fresh. Clean. Delivered.",
    description: "Premium dry cleaning and laundry with free pickup and delivery. Fresh clothes, more time for you.",
    primaryCta: "Schedule Pickup",
    secondaryCta: "See Pricing",
    features: ["Free Pickup", "Eco-Friendly", "24hr Service"],
  },
  serviceMenu: {
    heading: "Our Services",
    description: "Everything your wardrobe needs",
    services: [
      { name: "Dry Cleaning", description: "Professional dry cleaning for suits, dresses, and delicates", price: "From $4.50/item" },
      { name: "Wash & Fold", description: "Machine wash, dry, and folded by weight", price: "From $1.50/lb" },
      { name: "Ironing & Pressing", description: "Expert pressing for shirts, pants, and formal wear", price: "From $2.50/item" },
      { name: "Stain Removal", description: "Specialized treatment for tough stains", price: "From $3.00/item" },
      { name: "Comforter & Bedding", description: "Large item cleaning for comforters and blankets", price: "From $12.00" },
      { name: "Leather & Suede Care", description: "Specialized cleaning for leather and suede", price: "From $15.00" },
    ],
  },
  pricingList: {
    heading: "Simple & Transparent Pricing",
    description: "No hidden fees — pay only for what you need",
    items: [
      { item: "Shirt (Dry Clean)", price: "$4.50" },
      { item: "Suit (2-piece)", price: "$12.00" },
      { item: "Dress (Short)", price: "$8.00" },
      { item: "Dress (Long/Formal)", price: "$14.00" },
      { item: "Wash & Fold (per lb)", price: "$1.50" },
      { item: "Pants (Press Only)", price: "$3.00" },
      { item: "Comforter (Twin)", price: "$12.00" },
      { item: "Comforter (Queen/King)", price: "$18.00" },
    ],
  },
  pickupScheduling: {
    heading: "Schedule a Pickup",
    description: "We pick up, clean, and deliver — you relax",
  },
  deliveryZones: {
    heading: "Check Your Zone",
    description: "Free delivery within most metro areas",
    zones: [
      { name: "Zone A — Downtown", coverage: "Free delivery", eta: "Same day" },
      { name: "Zone B — Midtown", coverage: "Free delivery", eta: "24 hours" },
      { name: "Zone C — Suburbs", coverage: "Free delivery", eta: "48 hours" },
      { name: "Zone D — Extended", coverage: "$5 fee", eta: "48 hours" },
    ],
  },
};

export default content;
