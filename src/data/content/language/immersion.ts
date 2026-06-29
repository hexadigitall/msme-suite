import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Total language immersion",
    headline: "Live the",
    headlineSuffix: "Language.",
    description: "Intensive immersion programs combining language study, homestay living, and cultural activities for rapid fluency gains.",
    primaryCta: "Explore Trips",
    secondaryCta: "View Homestays",
    features: ["12 Destinations", "2\u201312 Week Programs", "CEFR B2 Guarantee"],
  },
  tripDestinations: {
    heading: "Immersion Trips",
    description: "Choose your destination and transform your language skills",
    items: [
      { country: "Spain", city: "Valencia", desc: "Intensive Spanish program with beachside homestay and Mediterranean lifestyle.", duration: "2\u20138 weeks", level: "All Levels" },
      { country: "France", city: "Nice", desc: "French immersion on the C\u00f4te d\u2019Azur with cooking classes and local excursions.", duration: "2\u20138 weeks", level: "Beginner+" },
      { country: "Japan", city: "Fukuoka", desc: "Japanese immersion in a vibrant coastal city with tea ceremony and martial arts.", duration: "4\u201312 weeks", level: "Intermediate" },
      { country: "Germany", city: "Freiburg", desc: "German immersion in the Black Forest with outdoor adventures and local traditions.", duration: "2\u20138 weeks", level: "All Levels" },
      { country: "Costa Rica", city: "Tamarindo", desc: "Spanish immersion on the Pacific coast with surfing, yoga, and eco-adventures.", duration: "2\u20136 weeks", level: "Beginner+" },
      { country: "South Korea", city: "Busan", desc: "Korean immersion in Korea\u2019s second city with K-culture and coastal explorations.", duration: "4\u201312 weeks", level: "All Levels" },
    ],
  },
  homestayProgram: {
    heading: "Live Like a Local",
    description: "Experience authentic daily life with a carefully matched host family",
    items: [
      { title: "Private Room", desc: "Your own comfortable space in a carefully selected local home." },
      { title: "Daily Meals", desc: "Home-cooked breakfast and dinner included, dietary needs accommodated." },
      { title: "Language Practice", desc: "Daily conversation with native speakers accelerates your fluency naturally." },
      { title: "Cultural Immersion", desc: "Participate in family traditions, local festivals, and daily community life." },
      { title: "Local Support", desc: "Dedicated on-site coordinators available 24/7 for any assistance needed." },
      { title: "Airport Transfer", desc: "Stress-free arrival with pickup and drop-off included in your program." },
    ],
  },
  activitySchedule: {
    heading: "Weekly Activity Schedule",
    description: "Every day is a new adventure in immersion",
    items: [
      { day: "Monday", morning: "Language Class (9am\u201312pm)", afternoon: "City walking tour", evening: "Family dinner & conversation" },
      { day: "Tuesday", morning: "Language Class (9am\u201312pm)", afternoon: "Cooking workshop", evening: "Film night with locals" },
      { day: "Wednesday", morning: "Language Class (9am\u201312pm)", afternoon: "Museum visit", evening: "Free time" },
      { day: "Thursday", morning: "Language Class (9am\u201312pm)", afternoon: "Sports & recreation", evening: "Cultural exchange event" },
      { day: "Friday", morning: "Language Class (9am\u201312pm)", afternoon: "Weekend trip briefing", evening: "Group dinner out" },
      { day: "Saturday", morning: "Excursion: day trip", afternoon: "Excursion continues", evening: "Free time" },
      { day: "Sunday", morning: "Free time / rest", afternoon: "Family activities", evening: "Weekly reflection" },
    ],
  },
  progressDashboard: {
    heading: "Your Immersion Dashboard",
    description: "Track progress, activities, and program milestones in real time",
    items: [
      { label: "Hours of Language Instruction", value: "120+", change: "per 4-week program" },
      { label: "CEFR Level Gained", value: "+1.5", change: "average per 4 weeks" },
      { label: "Cultural Activities", value: "50+", change: "included per program" },
      { label: "Countries Available", value: "12", change: "across 4 continents" },
    ],
  },
};

export default content;
