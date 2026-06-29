import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "12,000+ members and growing",
    headline: "Learn Together. Grow Together.",
    description: "A vibrant community of learners, creators, and mentors. Discuss, collaborate, and level up together.",
    primaryCta: "Join Free",
    secondaryCta: "Browse Discussions",
    features: ["Join 12,000+ members"],
  },
  discussionBoards: {
    heading: "What's Being Discussed",
    tags: ["All", "Productivity", "Portfolio", "Design", "Discussion", "Career", "Tech"],
    discussions: [
      { title: "How do you stay motivated during long projects?", author: "Alex Chen", replies: 24, views: 342, tag: "Productivity", time: "2h ago", avatar: "AC" },
      { title: "Share your portfolio — let's give feedback!", author: "Maya K.", replies: 18, views: 256, tag: "Portfolio", time: "4h ago", avatar: "MK" },
      { title: "Best resources for learning UI/UX design in 2026?", author: "Jordan Lee", replies: 31, views: 489, tag: "Design", time: "6h ago", avatar: "JL" },
      { title: "Weekly thread: What did you learn this week?", author: "Riley T.", replies: 42, views: 567, tag: "Discussion", time: "1d ago", avatar: "RT" },
    ],
  },
  memberDirectory: {
    heading: "Meet Our Members",
    subtitle: "Connect with like-minded learners from around the world.",
    members: [
      { name: "Priya Sharma", role: "UX Designer", location: "Mumbai, IN", avatar: "PS", active: true },
      { name: "Carlos Mendez", role: "Full-Stack Dev", location: "Bogotá, CO", avatar: "CM", active: true },
      { name: "Aisha Williams", role: "Product Manager", location: "Lagos, NG", avatar: "AW", active: true },
      { name: "Takashi Ito", role: "Data Scientist", location: "Tokyo, JP", avatar: "TI", active: false },
      { name: "Emma Johansson", role: "Content Creator", location: "Stockholm, SE", avatar: "EJ", active: false },
      { name: "Rahul Verma", role: "Entrepreneur", location: "Delhi, IN", avatar: "RV", active: false },
    ],
  },
  groupChallenges: {
    heading: "Join a Challenge",
    subtitle: "Push your skills further with timed, community-driven challenges.",
    challenges: [
      { name: "30-Day Coding Challenge", participants: 342, daysLeft: 12, icon: "💻" },
      { name: "Design Sprint", participants: 186, daysLeft: 5, icon: "🎨" },
      { name: "Write Freely", participants: 95, daysLeft: 18, icon: "✍️" },
    ],
  },
  liveEvents: {
    heading: "Upcoming Events",
    subtitle: "Learn together in real-time. Workshops, AMAs, and hackathons.",
    events: [
      { title: "Community AMA with Industry Leaders", date: "Jul 15, 2026", time: "3:00 PM EST", attendees: 156, type: "Live" },
      { title: "Portfolio Review Workshop", date: "Jul 22, 2026", time: "2:00 PM EST", attendees: 89, type: "Workshop" },
      { title: "Monthly Hackathon: Build for Good", date: "Aug 5, 2026", time: "9:00 AM EST", attendees: 234, type: "Hackathon" },
    ],
  },
};

export default content;
