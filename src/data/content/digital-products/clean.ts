import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Launching March 2026",
    headline: "Launch Your Digital Course",
    description: "Everything you need to create, market, and sell your online course. No tech skills required.",
    primaryCta: "Get Started Free",
    secondaryCta: "Watch Demo",
    features: ["Lifetime access", "30-day refund", "Certificate"],
  },
  curriculum: {
    heading: "What You'll Learn",
    subtitle: "A structured path from beginner to confident practitioner.",
    link: "View Full Syllabus →",
    modules: [
      { title: "Module 1: Foundations", lessons: 8, duration: "2.5 hrs", desc: "Core principles and setting up your workspace." },
      { title: "Module 2: Core Skills", lessons: 12, duration: "3.5 hrs", desc: "Hands-on practice with essential techniques." },
      { title: "Module 3: Advanced Topics", lessons: 10, duration: "4 hrs", desc: "Deep dive into advanced concepts and workflows." },
      { title: "Module 4: Real Projects", lessons: 6, duration: "3 hrs", desc: "Build real-world projects from scratch." },
      { title: "Module 5: Mastery & Beyond", lessons: 4, duration: "2 hrs", desc: "Polish your skills and explore next steps." },
    ],
  },
  pricing: {
    heading: "Invest in Your Growth",
    subtitle: "Choose the plan that fits your goals.",
    plans: [
      { name: "Starter", price: "$49", desc: "Get started with the basics", features: ["5 modules", "PDF resources", "Community access", "Lifetime updates"], popular: false },
      { name: "Pro", price: "$149", desc: "Best value for serious learners", features: ["Everything in Starter", "Live Q&A sessions", "Project feedback", "Certificate of completion", "Bonus material"], popular: true },
      { name: "Enterprise", price: "$499", desc: "For teams and organizations", features: ["Everything in Pro", "Team dashboard", "Custom curriculum", "Dedicated support", "Bulk enrollment"], popular: false },
    ],
  },
  testimonials: {
    heading: "What Our Students Say",
    subtitle: "Join thousands of successful graduates.",
    items: [
      { name: "Alex Rivera", role: "Course Graduate", text: "This course completely transformed my career. The structured curriculum and hands-on projects gave me the confidence to launch my own business.", rating: 5 },
      { name: "Maya Patel", role: "Freelance Designer", text: "I had been struggling with imposter syndrome for years. This course gave me the skills and the confidence to charge what I'm worth.", rating: 5 },
      { name: "Jordan Kim", role: "Product Manager", text: "The instructor's approach to teaching is unmatched. Complex concepts broken down into digestible, actionable steps.", rating: 5 },
      { name: "Priya Sharma", role: "Career Switcher", text: "I went from zero experience to landing my dream job in just 4 months. The career support and community are incredible.", rating: 5 },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    subtitle: "Everything you need to know before enrolling.",
    items: [
      { q: "Is this course suitable for beginners?", a: "Absolutely! The curriculum starts from the fundamentals and gradually builds up to advanced topics. No prior experience is required." },
      { q: "How long do I have access to the course?", a: "You get lifetime access to all course materials, including future updates and additions." },
      { q: "Is there a money-back guarantee?", a: "Yes, we offer a 30-day full refund policy. If you're not satisfied, we'll refund your investment — no questions asked." },
      { q: "Will I receive a certificate upon completion?", a: "Yes, every graduate receives a verified certificate that you can share on LinkedIn or add to your resume." },
      { q: "Can I access the course on mobile?", a: "Yes, the platform is fully responsive and optimized for all devices — desktop, tablet, and mobile." },
    ],
  },
};

export default content;
