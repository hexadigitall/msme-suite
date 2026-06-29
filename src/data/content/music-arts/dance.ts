import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Find Your Rhythm",
    headlineFirst: "Move with",
    headlineSecond: "Purpose & Grace",
    description: "From ballet to hip hop, our classes inspire confidence, creativity, and joy through movement.",
    primaryCta: "View Class Schedule",
    secondaryCta: "Meet Instructors",
    features: ["15+ Class Types", "8 Studios", "All Ages"],
  },
  classSchedule: {
    heading: "Weekly Class Schedule",
    subtitle: "Find the perfect class for your level and style",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    rows: [
      { time: "9:00 AM", mon: "Ballet I", tue: "Pilates", wed: "Ballet I", thu: "Pilates", fri: "Open Floor" },
      { time: "10:30 AM", mon: "Hip Hop", tue: "Contemporary", wed: "Hip Hop", thu: "Contemporary", fri: "Jazz Funk" },
      { time: "12:00 PM", mon: "Lunch Flow", tue: "Lunch Flow", wed: "Lunch Flow", thu: "Lunch Flow", fri: "Lunch Flow" },
      { time: "2:00 PM", mon: "Tap", tue: "Musical Theater", wed: "Tap", thu: "Musical Theater", fri: "Ballroom" },
      { time: "4:00 PM", mon: "Ballet II", tue: "Acro", wed: "Ballet II", thu: "Acro", fri: "Contemporary" },
      { time: "5:30 PM", mon: "Teen Hip Hop", tue: "Teen Ballet", wed: "Teen Hip Hop", thu: "Teen Ballet", fri: "Teen Jazz" },
      { time: "7:00 PM", mon: "Adult Ballet", tue: "Salsa", wed: "Adult Ballet", thu: "Salsa", fri: "Social Dance" },
    ],
  },
  performanceGallery: {
    heading: "Performance Moments",
    subtitle: "Capturing the energy and artistry of our dancers",
    cta: "View All →",
    items: [
      { label: "Ballet Recital" },
      { label: "Hip Hop Workshop" },
      { label: "Contemporary Flow" },
      { label: "Tap Showcase" },
      { label: "Jazz Ensemble" },
      { label: "Annual Gala" },
    ],
  },
  instructorProfiles: {
    heading: "Meet Our Instructors",
    subtitle: "Passionate professionals dedicated to your growth",
    instructors: [
      { name: "Sofia Reyes", styles: "Ballet, Contemporary, Pointe", bio: "Former principal dancer with American Ballet Theatre" },
      { name: "Darnell Brooks", styles: "Hip Hop, Breaking, Krump", bio: "World Hip Hop Dance champion and choreographer" },
      { name: "Yuki Tanaka", styles: "Modern, Jazz, Tap", bio: "Trained at the Broadway Dance Center, 10+ years teaching" },
      { name: "Mia Santoro", styles: "Pilates, Salsa, Ballroom", bio: "Certified Pilates instructor and Latin dance specialist" },
    ],
  },
  registrationPortal: {
    heading: "Choose Your Class",
    subtitle: "Find your style and register in minutes",
    classTypes: [
      { name: "Ballet", level: "All Levels", schedule: "Mon/Wed/Fri" },
      { name: "Hip Hop", level: "Beginner to Advanced", schedule: "Mon/Wed" },
      { name: "Contemporary", level: "Intermediate+", schedule: "Tue/Thu" },
      { name: "Jazz", level: "All Levels", schedule: "Fri" },
      { name: "Tap", level: "Beginner to Advanced", schedule: "Mon/Wed" },
      { name: "Pilates", level: "All Levels", schedule: "Tue/Thu" },
    ],
  },
};

export default content;
