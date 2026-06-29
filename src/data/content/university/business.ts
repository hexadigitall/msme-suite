import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Sterling Business School · Where Leaders Are Made",
    headlineFirst: "Shape the",
    headlineSecond: "Future",
    headlineThird: "of Business.",
    description: "A world-class business school developing visionary leaders through rigorous academics, executive insight, and global perspective.",
    primaryCta: "Explore MBA Programs",
    secondaryCta: "View Brochure",
    features: ["🏆 #12 Global Ranking", "🌍 40K+ Alumni", "💼 96% Placement"],
  },
  mbaPrograms: {
    heading: "World-Class Programs",
    subtitle: "Rigorously designed curricula for every stage of your career",
    cta: "All Programs →",
    programs: [
      { name: "Full-Time MBA", duration: "2 Years", format: "On-Campus", desc: "Immerse yourself in a transformative, cohort-based experience with global consulting projects." },
      { name: "Executive MBA", duration: "18 Months", format: "Weekend Hybrid", desc: "Designed for senior leaders balancing career advancement with professional commitments." },
      { name: "Part-Time MBA", duration: "3 Years", format: "Evening/Online", desc: "Flexible format for working professionals seeking to accelerate their career trajectory." },
      { name: "Global MBA", duration: "2 Years", format: "Multi-Campus", desc: "Study across three continents with immersive rotations in London, Singapore, and São Paulo." },
      { name: "Master of Finance", duration: "1 Year", format: "On-Campus", desc: "Intensive quantitative finance program with CFA-track curriculum and trading floor access." },
      { name: "Master of Analytics", duration: "1 Year", format: "Hybrid", desc: "Data-driven decision-making with AI, machine learning, and business intelligence specialization." },
    ],
  },
  executiveEducation: {
    heading: "Elevate Your Leadership",
    description: "Executive programs designed for senior professionals and C-suite leaders seeking to sharpen their strategic edge.",
    cta: "Explore Executive Programs",
    programs: [
      { title: "Advanced Management Program", duration: "6 Weeks" },
      { title: "Leadership Excellence", duration: "4 Weeks" },
      { title: "Digital Transformation", duration: "3 Weeks" },
      { title: "Strategic Negotiation", duration: "2 Weeks" },
      { title: "Financial Leadership", duration: "4 Weeks" },
      { title: "Innovation Strategy", duration: "3 Weeks" },
    ],
    visualTitle: "Transform Your Career",
    visualSubtitle: "Cohort starts quarterly",
  },
  alumniSuccess: {
    heading: "Leaders Across Industries",
    subtitle: "Our 40,000+ alumni are shaping the world from boardrooms to startups",
    cta: "Alumni Network →",
    alumni: [
      { name: "Elena Vasquez", title: "CEO, Meridian Capital Group", era: "MBA 2005", story: "From investment analyst to leading a $12B private equity firm." },
      { name: "David Okonkwo", title: "CTO, Pulse Technologies", era: "MBA 2010", story: "Founded two startups before becoming CTO of a Fortune 500 company." },
      { name: "Priya Sharma", title: "Managing Partner, Aurora Ventures", era: "EMBA 2015", story: "Left a VP role to launch her own venture capital fund." },
      { name: "James Mitchell", title: "President, Pacific Industries", era: "MBA 1998", story: "Transformed a regional manufacturer into a global enterprise." },
      { name: "Aisha Al-Rashid", title: "Director, UN Development", era: "MPA 2012", story: "Leading sustainable development initiatives across Southeast Asia." },
      { name: "Michael Chen", title: "Founder, Nexus Robotics", era: "MBA 2018", story: "Raised $200M for AI-powered logistics automation." },
    ],
  },
  corporatePartners: {
    heading: "Trusted by Industry Leaders",
    subtitle: "Collaborating with the world's most influential organizations",
    partners: [
      { name: "Goldman Sachs", tier: "Strategic Partner" },
      { name: "McKinsey & Co", tier: "Strategic Partner" },
      { name: "Google", tier: "Innovation Partner" },
      { name: "Deloitte", tier: "Strategic Partner" },
      { name: "Amazon", tier: "Innovation Partner" },
      { name: "JPMorgan Chase", tier: "Strategic Partner" },
      { name: "Boston Consulting Group", tier: "Strategic Partner" },
      { name: "Microsoft", tier: "Innovation Partner" },
    ],
  },
};

export default content;
