import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Luxury wellness awaits",
    headline: "Rejuvenate Your Senses",
    description: "Step into a sanctuary of serenity. Luxury spa treatments designed to restore, refresh, and revitalize.",
    primaryCta: "Explore Treatments",
    secondaryCta: "View Gallery",
  },
  treatmentMenu: {
    heading: "Curated Wellness Experiences",
    subtitle: "Every treatment is a journey into tranquility",
    treatments: [
      { name: "Signature Facial", duration: "75 min", price: "$185", desc: "Customized facial with organic serums and micro-current lifting" },
      { name: "Deep Tissue Massage", duration: "60 min", price: "$150", desc: "Therapeutic massage targeting tension and muscle recovery" },
      { name: "Hot Stone Therapy", duration: "90 min", price: "$210", desc: "Warm basalt stones combined with Swedish massage techniques" },
      { name: "Body Scrub & Wrap", duration: "80 min", price: "$195", desc: "Exfoliating sea salt scrub followed by a nourishing seaweed wrap" },
      { name: "Aromatherapy Session", duration: "60 min", price: "$165", desc: "Essential oil blends tailored to your mood and needs" },
      { name: "Couples Massage", duration: "90 min", price: "$380", desc: "Side-by-side massage in our private couples suite" },
    ],
  },
  spaGallery: {
    heading: "Our Sanctuary",
    subtitle: "A glimpse into your tranquil escape",
    items: [
      { label: "Treatment Rooms" },
      { label: "Relaxation Lounge" },
      { label: "Sauna & Steam" },
      { label: "Outdoor Gardens" },
      { label: "Salt Room" },
      { label: "Couples Suite" },
    ],
  },
  giftCards: {
    heading: "The Gift of Wellness",
    subtitle: "Give the gift of relaxation and rejuvenation",
    cards: [
      { name: "Tranquil Escape", price: "$150", desc: "Choose any 60-min treatment" },
      { name: "Ultimate Relaxation", price: "$300", desc: "Two 90-min treatments + lounge access" },
      { name: "Spa Day", price: "$500", desc: "Full-day access + three treatments + lunch" },
    ],
  },
  membershipPlans: {
    heading: "Elevate Your Wellness Journey",
    subtitle: "Exclusive benefits for our cherished members",
    plans: [
      { name: "Silver", price: "$89", per: "/month", perks: ["1 treatment per month", "10% off additional services", "Lounge access", "Guest pass (annual)"], popular: false },
      { name: "Gold", price: "$179", per: "/month", perks: ["2 treatments per month", "20% off additional services", "Lounge + sauna access", "Quarterly guest passes", "Birthday premium treatment"], popular: true },
      { name: "Platinum", price: "$349", per: "/month", perks: ["4 treatments per month", "30% off additional services", "Full facility access", "Monthly guest passes", "Priority booking", "Annual wellness retreat"], popular: false },
    ],
  },
};

export default content;
