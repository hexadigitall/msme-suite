import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Personalized academic mentorship",
    headlineFirst: "Unlock Your",
    headlineSecond: "Full Potential.",
    description: "One-on-one academic coaching designed to build confidence, improve study habits, and achieve measurable results.",
    primaryCta: "Get Started",
    secondaryCta: "See Packages",
    features: ["5K+ Students", "92% Improvement", "1:1 Coaching"],
  },
  coachingPackages: {
    heading: "Choose Your Path",
    subtitle: "Flexible coaching plans tailored to your needs",
    packages: [
      { name: "Starter", price: "$199", period: "/month", desc: "Foundational coaching for building study habits and academic confidence.", features: ["2 sessions per week", "Study plan creation", "Email support", "Progress reports"], highlighted: false },
      { name: "Accelerator", price: "$349", period: "/month", desc: "Intensive coaching with personalized strategies for measurable improvement.", features: ["3 sessions per week", "Custom study plan", "Priority email & chat", "Weekly progress tracking", "Parent check-ins"], highlighted: true },
      { name: "Premium", price: "$599", period: "/month", desc: "All-inclusive coaching with unlimited support and holistic academic guidance.", features: ["4 sessions per week", "Unlimited messaging", "Subject-specific tutoring", "Test prep integration", "Monthly reviews", "College guidance"], highlighted: false },
    ],
  },
  successStories: {
    heading: "Real Students, Real Results",
    subtitle: "Hear from students who transformed their academic journey",
    stories: [
      { name: "Maya Johnson", school: "Lincoln High", grade: "A– to A+", quote: "My coach helped me completely transform my study approach. I went from dreading exams to actually feeling confident." },
      { name: "Alex Rivera", school: "Westbrook Academy", grade: "B to A", quote: "The personalized attention made all the difference. I finally understand how to study effectively." },
      { name: "Sophia Kim", school: "Northside Prep", grade: "C+ to A–", quote: "I was struggling with time management. My coach gave me tools I still use every day." },
      { name: "Ethan Patel", school: "Summit School", grade: "B– to A–", quote: "The progress tracking kept me accountable and motivated. I exceeded my own expectations." },
    ],
  },
  sessionBooking: {
    heading: "Book a Session",
    subtitle: "Schedule your coaching session at a time that works for you",
    slots: [
      { day: "Monday", times: ["9:00 am", "10:30 am", "1:00 pm", "3:00 pm"] },
      { day: "Tuesday", times: ["9:00 am", "11:00 am", "2:00 pm", "4:00 pm"] },
      { day: "Wednesday", times: ["10:00 am", "11:30 am", "2:00 pm", "5:00 pm"] },
      { day: "Thursday", times: ["9:00 am", "10:00 am", "1:30 pm", "3:30 pm"] },
      { day: "Friday", times: ["9:00 am", "11:00 am", "2:00 pm", "4:30 pm"] },
    ],
  },
  progressTracking: {
    heading: "Track Your Growth",
    description: "Monitor your development across key academic areas with detailed analytics and personalized recommendations.",
    cta: "View Full Dashboard",
    areas: [
      { label: "Study Habits", progress: 85 },
      { label: "Subject Mastery", progress: 72 },
      { label: "Test Readiness", progress: 68 },
      { label: "Time Management", progress: 91 },
    ],
    visualTitle: "Growth Analytics",
    visualSubtitle: "Up 23% this semester",
  },
};

export default content;
