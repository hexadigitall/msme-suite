import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Open Tonight \u00B7 21+",
    headline: "The Night Starts Here",
    description: "Craft cocktails, curated sounds, and an electric atmosphere. Welcome to the destination where every night is an event.",
    primaryCta: "Reserve Your Night",
    secondaryCta: "View Events",
    features: ["Live Music", "VIP Bottle Service", "Rooftop Bar"],
  },
  cocktailMenu: {
    heading: "Liquid Art",
    subtitle: "Crafted by award-winning mixologists",
    items: [
      { name: "Neon Spritz", desc: "Aperol, prosecco, blood orange, rosemary", price: "$18" },
      { name: "Smoked Old Fashioned", desc: "Bourbon, smoked cherry, orange bitters", price: "$22" },
      { name: "Purple Rain", desc: "Vodka, elderflower, lavender, lemon", price: "$17" },
      { name: "Midnight Margarita", desc: "Reposado, blackberry, lime, taj\u00EDn rim", price: "$19" },
      { name: "Velvet Negroni", desc: "Gin, Campari, sweet vermouth, chocolate bitters", price: "$21" },
      { name: "Cosmic Collins", desc: "Gin, cucumber, elderflower, soda, pearl dust", price: "$18" },
    ],
  },
  eventCalendar: {
    heading: "Upcoming Events",
    events: [
      { day: "Thu 3", title: "Neon Nights", desc: "House & Techno \u00B7 DJ Astra" },
      { day: "Fri 4", title: "Live Jazz", desc: "Smooth vibes \u00B7 The Midnight Trio" },
      { day: "Sat 5", title: "Bottle Service", desc: "VIP tables available" },
      { day: "Sun 6", title: "Sunday Sessions", desc: "Rooftop lounge \u00B7 Open bar 9\u201311" },
    ],
  },
  vipSections: {
    heading: "Elevate Your Night",
    subtitle: "Exclusive bottle service & VIP packages",
    tiers: [
      {
        name: "Diamond Table",
        capacity: "Up to 8 guests",
        perks: ["Priority entry", "Personal mixologist", "Champagne tower", "Custom playlist"],
      },
      {
        name: "Gold Booth",
        capacity: "Up to 6 guests",
        perks: ["Express line", "Bottle selection", "Dedicated server", "Coat check"],
      },
      {
        name: "Silver Lounge",
        capacity: "Up to 4 guests",
        perks: ["Reserved seating", "Welcome round", "Priority bar", "Late checkout"],
      },
    ],
  },
  tableBooking: {
    heading: "Secure Your Table",
    description: "Weekends book fast \u2014 reserve ahead",
    guestOptions: ["2 Guests", "4 Guests", "6 Guests", "8+ Guests"],
    timeOptions: ["9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM"],
    buttonText: "Book Your Night",
  },
};

export default content;
