import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Gamified Learning Experience",
    headline: "Learning That Feels Like Play",
    description: "Earn badges, climb the leaderboard, and unlock achievements as you master new skills. Education has never been this fun.",
    primaryCta: "Play for Free",
    secondaryCta: "See How It Works",
    features: ["50+ achievements", "10k+ learners", "4.9 average rating"],
  },
  badgeSystem: {
    heading: "Collect Them All",
    subtitle: "Unlock achievements as you progress through your learning journey.",
    badges: [
      { name: "Quick Starter", icon: "🚀", desc: "Complete your first lesson", earned: true },
      { name: "Knowledge Seeker", icon: "📚", desc: "Finish 5 lessons in a day", earned: true },
      { name: "Streak Master", icon: "🔥", desc: "7-day learning streak", earned: true },
      { name: "Quiz Whiz", icon: "🧠", desc: "Perfect score on any quiz", earned: false },
      { name: "Helping Hand", icon: "🤝", desc: "Help 3 fellow learners", earned: false },
      { name: "Night Owl", icon: "🦉", desc: "Learn after midnight", earned: false },
    ],
  },
  quizInterface: {
    heading: "Test Your Knowledge",
    subtitle: "Challenge yourself with quick quizzes after each module.",
    questions: [
      { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"], correct: 0 },
      { q: "Which HTML tag is used for a hyperlink?", options: ["<link>", "<a>", "<href>", "<nav>"], correct: 1 },
      { q: "What is the correct way to declare a variable in JavaScript?", options: ["var x = 5;", "variable x = 5;", "x = 5;", "int x = 5;"], correct: 0 },
    ],
  },
  leaderboard: {
    heading: "Top Learners",
    subtitle: "Compete, earn XP, and climb the ranks.",
    entries: [
      { rank: 1, name: "LunaStar", avatar: "🌟", xp: 2840, level: 42, badge: "🏆" },
      { rank: 2, name: "CodeNinja", avatar: "🥷", xp: 2710, level: 40, badge: "🥈" },
      { rank: 3, name: "PixelQueen", avatar: "👑", xp: 2550, level: 38, badge: "🥉" },
      { rank: 4, name: "ByteWizard", avatar: "🧙", xp: 2320, level: 35, badge: null },
      { rank: 5, name: "DataDragon", avatar: "🐉", xp: 2100, level: 32, badge: null },
    ],
    yourRank: { rank: 12, name: "You", avatar: "😎", xp: 1450, level: 22 },
  },
};

export default content;
