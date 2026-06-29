import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Learn anywhere, anytime",
    headline: "Your Future, Online",
    description: "Expert-led courses, interactive learning tools, and a supportive community — all from the comfort of your home.",
    primaryCta: "Explore Courses",
    secondaryCta: "Take a Tour",
    features: ["200+ Courses", "15K+ Learners", "4.8★ Rating"],
  },
  courseLibrary: {
    heading: "Explore Our Library",
    subtitle: "200+ expert-led courses across every topic",
    items: [
      { name: "Web Development Bootcamp", desc: "HTML, CSS, JavaScript, React & Node.js full-stack", duration: "12 weeks", level: "Beginner", students: 2340, gradient: "from-violet-100 to-fuchsia-50" },
      { name: "Data Science Foundation", desc: "Python, statistics, machine learning & data viz", duration: "10 weeks", level: "Intermediate", students: 1890, gradient: "from-fuchsia-100 to-violet-50" },
      { name: "Digital Marketing Mastery", desc: "SEO, content strategy, analytics & paid media", duration: "8 weeks", level: "Beginner", students: 1560, gradient: "from-violet-50 to-fuchsia-100" },
      { name: "UX/UI Design Pro", desc: "User research, wireframing, prototyping & Figma", duration: "10 weeks", level: "Intermediate", students: 1200, gradient: "from-fuchsia-50 to-violet-100" },
      { name: "Mobile App Development", desc: "React Native, Swift fundamentals & app deployment", duration: "12 weeks", level: "Intermediate", students: 980, gradient: "from-violet-100 to-fuchsia-100" },
      { name: "Business & Entrepreneurship", desc: "Business planning, finance, marketing & scaling", duration: "8 weeks", level: "Beginner", students: 1100, gradient: "from-fuchsia-100 to-violet-50" },
    ],
  },
  learningDashboard: {
    heading: "Your Learning at a Glance",
    subtitle: "Track your progress, celebrate milestones, stay motivated",
    items: [
      { label: "Courses in Progress", value: "4", change: "+1 this week", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", gradient: "from-violet-500 to-fuchsia-600" },
      { label: "Hours Learned", value: "28", change: "+5 this week", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", gradient: "from-fuchsia-500 to-pink-600" },
      { label: "Completed", value: "6", change: "2 certificates earned", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", gradient: "from-violet-400 to-fuchsia-500" },
      { label: "Streak", value: "12", change: "days in a row", icon: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z", gradient: "from-fuchsia-400 to-violet-600" },
    ],
  },
  progressTracking: {
    heading: "Track Your Learning Journey",
    description: "Visual progress tracking with milestone celebrations keeps you motivated and on target to achieve your goals.",
    items: [
      { label: "Web Development Bootcamp", progress: 72, color: "from-violet-500 to-fuchsia-500" },
      { label: "Data Science Foundation", progress: 45, color: "from-fuchsia-500 to-pink-500" },
      { label: "Digital Marketing Mastery", progress: 90, color: "from-violet-400 to-fuchsia-400" },
      { label: "UX/UI Design Pro", progress: 28, color: "from-fuchsia-400 to-pink-500" },
    ],
  },
  communityForum: {
    heading: "Learn Together",
    subtitle: "Join the discussion with 15,000+ fellow learners",
    items: [
      { title: "Tips for staying consistent with online learning", author: "Alex M.", replies: 24, time: "2h ago", tags: ["Study Tips", "Motivation"] },
      { title: "Web Dev Bootcamp — Week 3 check-in thread", author: "Sarah K.", replies: 18, time: "5h ago", tags: ["Web Dev", "Bootcamp"] },
      { title: "Looking for study buddies for Data Science course", author: "James L.", replies: 12, time: "1d ago", tags: ["Data Science", "Study Group"] },
      { title: "Share your portfolio projects and get feedback", author: "Priya R.", replies: 36, time: "3h ago", tags: ["Portfolio", "Feedback"] },
      { title: "Best resources for learning UX research methods", author: "Maya T.", replies: 15, time: "1d ago", tags: ["UX Design", "Resources"] },
      { title: "Career transition stories — from marketing to tech", author: "David W.", replies: 28, time: "6h ago", tags: ["Career", "Stories"] },
    ],
  },
};

export default content;
