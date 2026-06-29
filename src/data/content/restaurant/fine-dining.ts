import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "An Epicurean Experience",
    headline: "Art on a Plate, Served with Purpose",
    description: "An intimate tasting journey through seasonal ingredients, curated wine pairings, and the relentless pursuit of culinary perfection.",
    primaryCta: "Reserve Your Evening",
    secondaryCta: "View the Menu",
  },
  wineMenu: {
    heading: "Wine Pairing Menu",
    subtitle: "Each bottle selected to complement your tasting journey",
    items: [
      { name: "Ch\u00E2teau Margaux 2015", region: "Bordeaux, France", pair: "Filet Mignon", price: "$195" },
      { name: "Opus One 2018", region: "Napa Valley, USA", pair: "Roasted Lamb", price: "$175" },
      { name: "Gaja Barbaresco 2016", region: "Piedmont, Italy", pair: "Wild Mushroom Risotto", price: "$160" },
      { name: "Cloudy Bay Sauvignon Blanc", region: "Marlborough, NZ", pair: "Oysters & Shellfish", price: "$85" },
      { name: "Dom P\u00E9rignon 2012", region: "Champagne, France", pair: "Caviar Service", price: "$350" },
      { name: "Vega Sicilia \u00DAnico 2009", region: "Ribera del Duero, Spain", pair: "Aged Cheeses", price: "$280" },
    ],
  },
  privateDining: {
    heading: "Exclusive Spaces",
    spaces: [
      { name: "The Library", capacity: "12 guests" },
      { name: "The Wine Cellar", capacity: "20 guests" },
      { name: "The Terrace", capacity: "30 guests" },
      { name: "Chef's Table", capacity: "8 guests" },
    ],
  },
  chefsTable: {
    heading: "A Seat at the Pass",
    description: "Experience an intimate dining experience at our Chef's Table \u2014 situated directly in the kitchen pass. Watch every plate as it's composed, interact with our culinary team, and enjoy a bespoke tasting menu crafted in real time.",
    perks: [
      "Personalized 9-course tasting menu",
      "Sommelier-curated wine pairings",
      "Behind-the-scenes kitchen access",
      "Complimentary signed cookbook",
    ],
    cta: "Book the Chef's Table",
    price: "$225 per person",
  },
  reservationForm: {
    heading: "Secure Your Evening",
    description: "We look forward to hosting you",
    guestOptions: ["2 Guests", "3 Guests", "4 Guests", "5 Guests", "6+ Guests"],
    timeOptions: ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"],
    buttonText: "Confirm Reservation",
  },
};

export default content;
