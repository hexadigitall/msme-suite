import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Premium Learning Experience",
    headline: "Master Your Craft",
    description: "High-touch, high-impact education for professionals who demand the best. Mentorship, certificates, and a thriving community.",
    primaryCta: "Start Free Trial",
    secondaryCta: "View Programs",
    features: ["Verified certificates", "Lifetime access"],
  },
  dashboard: {
    heading: "Your Learning Hub",
    link: "View All Courses →",
    stats: [
      { label: "Enrolled Courses", value: "6", change: "+2 this month" },
      { label: "Completed", value: "3", change: "42% completion rate" },
      { label: "Certificates", value: "2", change: "1 in progress" },
      { label: "Streak", value: "12", change: "consecutive days" },
    ],
    courses: [
      { name: "Advanced Strategy", progress: 78, lessons: "24/32", instructor: "Dr. Sarah Walsh" },
      { name: "Leadership Mastery", progress: 45, lessons: "14/32", instructor: "James Okafor" },
      { name: "Data Analytics Pro", progress: 92, lessons: "28/32", instructor: "Priya Mehta" },
      { name: "Creative Direction", progress: 15, lessons: "4/28", instructor: "Marco Vella" },
    ],
  },
  progressTracking: {
    heading: "Track Your Journey",
    subtitle: "Milestones, progress bars, and achievements to keep you motivated.",
    milestones: [
      { name: "Course Completion", desc: "Finish all modules and assessments" },
      { name: "Capstone Project", desc: "Submit your final project for review" },
      { name: "Peer Review", desc: "Review 5 peer submissions" },
      { name: "Final Exam", desc: "Pass with 80% or higher" },
    ],
  },
  certificateSystem: {
    heading: "Earn Credentials",
    subtitle: "Industry-recognized certificates to boost your career.",
    link: "My Certificates →",
    items: [
      { name: "Professional Certificate", issuer: "Premium Academy", date: "Expected Jun 2026", progress: 78 },
      { name: "Advanced Specialization", issuer: "Industry Partners", date: "Expected Aug 2026", progress: 34 },
      { name: "Master Class Diploma", issuer: "Premium Academy", date: "Expected Dec 2026", progress: 12 },
    ],
  },
  communityFeed: {
    heading: "Member Feed",
    subtitle: "Connect, share, and grow with fellow learners.",
    link: "View Feed →",
    posts: [
      { user: "Alex Chen", avatar: "AC", role: "Strategy Track", text: "Just submitted my capstone project! The feedback loop with mentors was incredible. Feeling so proud right now.", likes: 24, comments: 8 },
      { user: "Sarah Kim", avatar: "SK", role: "Leadership Track", text: "Module 4's case study on organizational transformation was eye-opening. Highly recommend the supplementary readings.", likes: 18, comments: 5 },
      { user: "Marcus Webb", avatar: "MW", role: "Analytics Track", text: "Anyone working on the advanced regression assignment? Would love to form a study group for this weekend.", likes: 31, comments: 12 },
    ],
  },
};

export default content;
