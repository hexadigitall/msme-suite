import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Your study destination",
    headlineFirst: "Find Your Focus.",
    headlineSecond: "Study Better.",
    description: "Modern study spaces, expert tutors, and a curated resource library — everything you need to ace your exams.",
    primaryCta: "Browse Spaces",
    secondaryCta: "Find a Tutor",
    features: ["200+ Spaces", "500+ Tutors", "10K+ Resources"],
  },
  studySpaces: {
    heading: "Where You Study Matters",
    subtitle: "Find the perfect environment for your study session",
    cta: "View All →",
    spaces: [
      { name: "Quiet Study Room", capacity: 1, desc: "Individual pods with desk, lamp, and power outlets", amenities: ["WiFi", "Desk", "Power"], available: true },
      { name: "Group Study Suite", capacity: 6, desc: "Collaborative space with whiteboard and large table", amenities: ["Whiteboard", "Screen", "WiFi"], available: true },
      { name: "Library Reading Hall", capacity: 40, desc: "Silent study hall with natural lighting", amenities: ["Silent", "Natural Light", "WiFi"], available: false },
      { name: "Private Tutoring Room", capacity: 2, desc: "Soundproof room designed for one-on-one sessions", amenities: ["Soundproof", "Desk", "Charger"], available: true },
      { name: "Creative Studio", capacity: 8, desc: "Flexible space for group projects and presentations", amenities: ["Projector", "Flexible", "WiFi"], available: true },
      { name: "Podcast & Recording", capacity: 3, desc: "Acoustic-treated room for recording study content", amenities: ["Acoustic", "Mic", "Software"], available: true },
    ],
  },
  tutorScheduling: {
    heading: "Expert Tutors, Available Now",
    subtitle: "Book one-on-one sessions with verified subject experts",
    cta: "View All →",
    tutors: [
      { name: "Dr. Sarah Chen", subject: "Mathematics", rating: 4.9, sessions: 1240, desc: "PhD in Applied Math. SAT/ACT/GRE specialist." },
      { name: "Michael Rivera", subject: "Physics", rating: 4.8, sessions: 980, desc: "Former NASA researcher. AP & IB Physics expert." },
      { name: "Priya Patel", subject: "Chemistry", rating: 4.9, sessions: 1560, desc: "MCAT & AP Chemistry. Interactive lab sessions." },
      { name: "James Wilson", subject: "English", rating: 4.7, sessions: 870, desc: "Published author. Essay writing & literature." },
      { name: "Emily Nakamura", subject: "History", rating: 4.8, sessions: 720, desc: "PhD in History. AP World & US History expert." },
      { name: "David Kim", subject: "Computer Science", rating: 4.9, sessions: 2100, desc: "Software engineer. Python, Java, and algorithms." },
    ],
  },
  resourceLibrary: {
    heading: "Curated Resource Library",
    subtitle: "Thousands of study materials at your fingertips",
    cta: "Browse All →",
    resources: [
      { title: "Study Guide Library", type: "PDF", count: 240, desc: "Comprehensive study guides for all major subjects" },
      { title: "Flashcard Decks", type: "Interactive", count: 560, desc: "Pre-made flashcards for quick revision" },
      { title: "Video Tutorials", type: "Video", count: 180, desc: "Bite-sized lessons from top educators" },
      { title: "Practice Worksheets", type: "PDF", count: 420, desc: "Printable worksheets with answer keys" },
      { title: "Mind Map Templates", type: "Template", count: 85, desc: "Visual learning aids for complex topics" },
      { title: "Past Exam Papers", type: "Archive", count: 320, desc: "Real exam papers with marking schemes" },
    ],
  },
  workshopCalendar: {
    heading: "Upcoming Workshops",
    subtitle: "Interactive sessions led by expert instructors",
    cta: "Calendar →",
    workshops: [
      { title: "SAT Math Bootcamp", date: "Jul 15", time: "10am–1pm", spots: 28, max: 40, desc: "Intensive session covering algebra, geometry, and data analysis" },
      { title: "Essay Writing Workshop", date: "Jul 18", time: "2pm–5pm", spots: 15, max: 25, desc: "Structure, argumentation, and style for top-scoring essays" },
      { title: "Study Skills Masterclass", date: "Jul 22", time: "10am–12pm", spots: 35, max: 50, desc: "Proven techniques for memory, focus, and time management" },
      { title: "AP Biology Review", date: "Jul 25", time: "1pm–4pm", spots: 20, max: 30, desc: "Comprehensive review of molecular biology and genetics" },
      { title: "MCAT Strategy Session", date: "Jul 29", time: "10am–2pm", spots: 12, max: 20, desc: "Test-taking strategies for each MCAT section" },
      { title: "Language Study Circle", date: "Aug 1", time: "3pm–5pm", spots: 22, max: 30, desc: "Guided conversation practice in Spanish and French" },
    ],
  },
};

export default content;
