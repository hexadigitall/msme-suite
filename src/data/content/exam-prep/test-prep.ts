import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Results that speak",
    headlineFirst: "Ace Your Exam.",
    headlineSecond: "Guaranteed.",
    description: "Personalized test prep with AI-powered practice tests, real-time score tracking, and proven strategies to maximize your score.",
    primaryCta: "Take a Free Test",
    secondaryCta: "View Courses",
    features: ["50K+ Students", "98% Satisfaction", "Avg +180 Pts"],
  },
  practiceTests: {
    heading: "Real Test Experience",
    subtitle: "Timed, adaptive practice tests that mirror the real exam",
    cta: "View All →",
    tests: [
      { name: "SAT Full-Length", questions: 154, duration: "3h 15m", difficulty: "Adaptive", accuracy: 86 },
      { name: "ACT Practice", questions: 215, duration: "2h 55m", difficulty: "Medium", accuracy: 79 },
      { name: "GRE Verbal", questions: 40, duration: "1h", difficulty: "Hard", accuracy: 82 },
      { name: "GMAT Quant", questions: 31, duration: "62m", difficulty: "Hard", accuracy: 74 },
      { name: "LSAT Logic", questions: 24, duration: "35m", difficulty: "Advanced", accuracy: 71 },
      { name: "TOEFL iBT", questions: 56, duration: "3h", difficulty: "Medium", accuracy: 91 },
    ],
  },
  scoreTracking: {
    heading: "Track Every Point",
    description: "Detailed score analysis with section breakdowns, progress trends, and personalized improvement plans to help you reach your target.",
    cta: "View Full Report",
    scores: [
      { label: "SAT Math", score: 720, target: 800 },
      { label: "SAT Reading", score: 680, target: 750 },
      { label: "ACT English", score: 30, target: 34 },
      { label: "ACT Science", score: 28, target: 32 },
    ],
    visualTitle: "Score Projection",
    visualSubtitle: "On track to exceed target",
  },
  successMetrics: {
    heading: "Proven Results",
    subtitle: "Data-driven outcomes that speak for themselves",
    metrics: [
      { label: "Students Tutored", value: "52,000+", change: "+12% this year" },
      { label: "Avg Score Gain", value: "180", change: "points improvement" },
      { label: "Success Rate", value: "98%", change: "would recommend us" },
      { label: "Top Scores", value: "1,540", change: "SAT 1600 scorers" },
    ],
  },
  courseCatalog: {
    heading: "Find Your Course",
    subtitle: "Expert-led prep courses for every major exam",
    cta: "View All →",
    courses: [
      { name: "SAT Complete Prep", desc: "Full curriculum covering Math, Reading & Writing with 20 practice tests", duration: "12 weeks", level: "All Levels", students: 8450 },
      { name: "ACT Bootcamp", desc: "Intensive course with section-specific strategies and timed drills", duration: "8 weeks", level: "Intermediate", students: 5600 },
      { name: "GRE 6-Week Sprint", desc: "Focused verbal and quant review with full-length practice exams", duration: "6 weeks", level: "Advanced", students: 3200 },
      { name: "GMAT Foundations", desc: "Build core quant and verbal skills with structured lesson plans", duration: "10 weeks", level: "Beginner", students: 2800 },
      { name: "LSAT Logic Mastery", desc: "Deep dive into logical reasoning, analytical thinking, and reading comp", duration: "8 weeks", level: "Advanced", students: 1900 },
      { name: "TOEFL iBT Prep", desc: "Comprehensive prep for all four sections: Reading, Listening, Speaking, Writing", duration: "6 weeks", level: "Beginner", students: 4100 },
    ],
  },
};

export default content;
