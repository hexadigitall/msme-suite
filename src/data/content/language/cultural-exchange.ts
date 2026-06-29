import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Explore the world through exchange",
    headline: "Go Further.",
    headlineSuffix: "Come Back Changed.",
    description: "Life-changing cultural exchange programs with carefully selected host families, immersive language learning, and global destinations.",
    primaryCta: "Explore Destinations",
    secondaryCta: "How It Works",
    features: ["15+ Countries", "5,000+ Alumni", "98% Recommend"],
  },
  programDestinations: {
    heading: "Where Will You Go?",
    description: "Choose from 15+ countries across four continents",
    items: [
      { country: "Spain", city: "Madrid, Barcelona", desc: "Rich culture, flamenco, and world-class cuisine in a vibrant Mediterranean setting.", duration: "3\u201312 months" },
      { country: "France", city: "Paris, Lyon", desc: "Art, fashion, and gastronomy in the heart of Europe\u2019s most romantic country.", duration: "3\u201312 months" },
      { country: "Japan", city: "Tokyo, Kyoto", desc: "Ancient temples meet cutting-edge technology in a uniquely fascinating culture.", duration: "6\u201312 months" },
      { country: "Germany", city: "Berlin, Munich", desc: "History, innovation, and efficiency in the heart of modern Europe.", duration: "3\u201312 months" },
      { country: "Costa Rica", city: "San Jos\u00e9", desc: "Pura vida awaits with rainforests, beaches, and warm hospitality.", duration: "3\u20136 months" },
      { country: "South Korea", city: "Seoul, Busan", desc: "K-pop, technology, and tradition blend in this dynamic East Asian hub.", duration: "6\u201312 months" },
    ],
  },
  hostFamilies: {
    heading: "Your Home Away From Home",
    description: "Carefully vetted host families ready to welcome you",
    items: [
      { name: "The Garc\u00eda Family", location: "Madrid, Spain", members: "4 members", desc: "Warm bilingual family with two children who loves hosting international students." },
      { name: "The Dupont Family", location: "Lyon, France", members: "3 members", desc: "Food-loving couple with one teenager, passionate about sharing French culture." },
      { name: "The Tanaka Family", location: "Kyoto, Japan", members: "5 members", desc: "Multi-generational family offering an authentic Japanese home experience." },
      { name: "The Schmidt Family", location: "Munich, Germany", members: "4 members", desc: "Active outdoorsy family who enjoys hiking, biking, and Bavarian traditions." },
      { name: "The Rodr\u00edguez Family", location: "San Jos\u00e9, Costa Rica", members: "4 members", desc: "Nature-loving family living near the rainforest with a beautiful garden." },
      { name: "The Kim Family", location: "Seoul, South Korea", members: "3 members", desc: "Modern Korean family excited to share K-culture and traditional cuisine." },
    ],
  },
  alumniStories: {
    heading: "Stories From the Road",
    description: "Real experiences from our global alumni community",
    items: [
      { name: "Emma Larson", program: "Spain, 6 months", quote: "Living with the Garc\u00eda family in Madrid completely transformed my Spanish and my outlook on life." },
      { name: "Lucas Moreau", program: "Japan, 12 months", quote: "My year in Kyoto was the most formative experience of my life. I gained a second family." },
      { name: "Aisha Patel", program: "Costa Rica, 3 months", quote: "Three months of pura vida taught me more about happiness than a lifetime in a classroom." },
      { name: "Oliver Schmidt", program: "Germany, 6 months", quote: "Living in Berlin helped me discover my independence and fluency in German." },
    ],
  },
  applicationGuide: {
    heading: "How to Apply",
    description: "Your journey starts with a few simple steps",
    steps: [
      { step: "01", title: "Choose Your Destination", desc: "Browse our programs and select the country and duration that fits your goals." },
      { step: "02", title: "Submit Application", desc: "Complete our online application with personal details, motivation letter, and references." },
      { step: "03", title: "Interview & Match", desc: "Virtual interview with our team and matching with a carefully selected host family." },
      { step: "04", title: "Pre-Departure Prep", desc: "Cultural orientation, language resources, travel arrangements, and visa support." },
      { step: "05", title: "Go! Live Your Exchange", desc: "Arrive in your host country, meet your family, and begin your transformative journey." },
      { step: "06", title: "Return & Reflect", desc: "Re-entry support, alumni network access, and opportunities to share your story." },
    ],
    cta: "Start Application",
  },
};

export default content;
