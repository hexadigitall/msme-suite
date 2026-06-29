import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Accredited Online University · 50K+ Students Worldwide",
    headlineFirst: "Learn Anywhere,",
    headlineSecond: "Achieve Everywhere",
    description: "Earn your accredited degree 100% online with flexible scheduling, interactive courses, and a global community of learners.",
    primaryCta: "Explore Degrees",
    secondaryCta: "Try Free Demo",
    features: ["50K+ Students", "120+ Countries", "95% Satisfaction"],
  },
  degreePrograms: {
    heading: "Earn Your Degree Online",
    subtitle: "Accredited bachelor's, master's, and certificate programs — 100% online",
    cta: "All Programs →",
    degrees: [
      { name: "B.S. Computer Science", desc: "Programming, algorithms, AI, and software engineering" },
      { name: "B.A. Business Administration", desc: "Management, marketing, finance, and entrepreneurship" },
      { name: "B.S. Data Science", desc: "Statistics, machine learning, data visualization" },
      { name: "B.A. Psychology", desc: "Cognitive science, behavioral psychology, counseling" },
      { name: "B.S. Nursing (RN to BSN)", desc: "Bridge program for registered nurses" },
      { name: "M.B.A. Online", desc: "Executive MBA with live cohort sessions" },
      { name: "M.S. Cybersecurity", desc: "Network security, cryptography, ethical hacking" },
      { name: "M.Ed. Instructional Design", desc: "Curriculum development and edtech leadership" },
      { name: "Graduate Certificate in AI", desc: "Deep learning, NLP, computer vision" },
    ],
  },
  dashboardMockup: {
    heading: "Your Learning Hub",
    subtitle: "Track progress, manage courses, and stay connected — all in one place",
    stats: [
      { label: "Courses Completed", value: "12", change: "+2 this month" },
      { label: "Current GPA", value: "3.8", change: "Top 10% of class" },
      { label: "Credits Earned", value: "48", change: "60% toward degree" },
      { label: "Active Courses", value: "4", change: "On track for semester" },
    ],
    upcomingTitle: "Upcoming Deadlines",
    upcoming: [
      { course: "CS 301: Data Structures", due: "Tomorrow, 11:59 PM", type: "Assignment" },
      { course: "MKT 202: Digital Marketing", due: "Wed, 2:00 PM", type: "Live Session" },
      { course: "PSY 101: Intro to Psychology", due: "Fri, 11:59 PM", type: "Quiz" },
      { course: "BUS 400: Capstone Project", due: "Dec 15, 11:59 PM", type: "Milestone" },
    ],
  },
  flexibleScheduling: {
    heading: "Learn on Your Terms",
    description: "Designed for working adults, parents, and lifelong learners. Our flexible model fits your life, not the other way around.",
    cta: "View Academic Calendar",
    features: [
      { title: "Self-Paced Learning", desc: "Access course materials 24/7 and study at your own rhythm." },
      { title: "Live Sessions", desc: "Weekly live classes with professors and peer discussion groups." },
      { title: "Mobile App", desc: "Full course access from your phone — learn on the go." },
      { title: "8-Week Terms", desc: "Year-round enrollment with 6 start dates per year." },
      { title: "Async Discussions", desc: "Engage with classmates and instructors across time zones." },
      { title: "1:1 Mentoring", desc: "Dedicated academic advisor and faculty office hours." },
    ],
    visualTitle: "6 Start Dates Per Year",
    visualSubtitle: "Next term begins soon",
  },
  globalAlumni: {
    heading: "A Worldwide Community",
    subtitle: "Across 120+ countries, our alumni are making an impact",
    regions: [
      { region: "North America", count: "18,000+" },
      { region: "Europe", count: "12,000+" },
      { region: "Asia Pacific", count: "10,000+" },
      { region: "Africa", count: "5,000+" },
      { region: "Latin America", count: "4,000+" },
      { region: "Middle East", count: "1,500+" },
    ],
    stories: [
      { name: "Amara Osei", degree: "B.S. Computer Science", location: "Accra, Ghana", quote: "Nova let me earn a world-class degree while working full-time. It changed my life." },
      { name: "Liam Connolly", degree: "M.B.A. Online", location: "Dublin, Ireland", quote: "The flexibility and quality exceeded my expectations. I was promoted before graduation." },
      { name: "Sofia Reyes", degree: "B.A. Psychology", location: "Bogotá, Colombia", quote: "As a single mom, the self-paced format made my degree possible. I graduated with honors." },
    ],
  },
};

export default content;
