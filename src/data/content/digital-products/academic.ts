import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Accredited Program · Est. 2024",
    headline: "Education You Can Trust",
    description: "Rigorous, accredited programs designed by leading academics and industry experts. Your future starts here.",
    primaryCta: "Explore Programs",
    secondaryCta: "View Accreditation",
    features: ["Accredited", "Transferable credits", "Verified"],
  },
  accreditation: {
    heading: "Trusted & Accredited",
    subtitle: "Our programs meet the highest standards of academic and professional excellence.",
    items: [
      { name: "International Accreditation Council", logo: "IAC", desc: "Globally recognized quality assurance" },
      { name: "National Board of Education", logo: "NBE", desc: "Government-approved curriculum standards" },
      { name: "Professional Standards Institute", logo: "PSI", desc: "Industry-aligned competency framework" },
      { name: "Digital Learning Consortium", logo: "DLC", desc: "Excellence in online education delivery" },
    ],
  },
  syllabus: {
    heading: "Course Structure",
    subtitle: "A comprehensive 4-week curriculum designed for deep learning.",
    weeks: [
      { title: "Week 1: Foundations", topics: ["Introduction to core concepts", "Historical context and frameworks", "Key terminology and definitions"], hours: 8 },
      { title: "Week 2: Theory & Application", topics: ["Theoretical models", "Case study analysis", "Practical application exercises"], hours: 10 },
      { title: "Week 3: Advanced Methods", topics: ["Advanced analytical techniques", "Research methodology", "Peer review session"], hours: 10 },
      { title: "Week 4: Integration", topics: ["Cross-disciplinary synthesis", "Capstone project kickoff", "Presentation and defense"], hours: 12 },
    ],
  },
  instructorProfiles: {
    heading: "Meet Your Instructors",
    subtitle: "Learn from world-class academics and industry leaders.",
    instructors: [
      { name: "Dr. Eleanor Vance", role: "Professor of Computer Science", credentials: "Ph.D., MIT · 20+ years experience" },
      { name: "Prof. Marcus Chen", role: "Director of Data Science", credentials: "Ph.D., Stanford · Former Google Research" },
      { name: "Dr. Sarah Okonkwo", role: "Associate Professor of Engineering", credentials: "Ph.D., Cambridge · Published author" },
      { name: "Prof. James Hartfield", role: "Professor of Business Analytics", credentials: "MBA, Harvard · 15+ years industry" },
    ],
  },
  studentPortal: {
    heading: "Everything in One Place",
    subtitle: "Your academic hub for courses, grades, and resources.",
    features: [
      { title: "Grade Book", desc: "Track your assignments and exam scores in real time." },
      { title: "Assignment Portal", desc: "Submit work, receive feedback, and track deadlines." },
      { title: "Academic Calendar", desc: "View important dates, deadlines, and events." },
      { title: "Library Access", desc: "Full access to academic journals and resources." },
    ],
  },
};

export default content;
