import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Grades 6–12 · College Preparatory",
    headline: "Prepare for Tomorrow",
    description: "A challenging, supportive environment where students build the skills, confidence, and character to succeed in college and beyond.",
    primaryCta: "Schedule a Visit",
    secondaryCta: "View Courses",
    features: ["99% Graduation", "AP Program", "College Prep"],
  },
  courseCatalog: {
    heading: "Explore Our Curriculum",
    items: [
      { name: "Mathematics", courses: "Algebra I & II, Geometry, Calculus, Statistics", emoji: "📐", gradient: "from-indigo-100 to-violet-50" },
      { name: "Science", courses: "Biology, Chemistry, Physics, Environmental Sci", emoji: "🔬", gradient: "from-violet-100 to-purple-50" },
      { name: "English", courses: "Literature, Composition, Creative Writing, Debate", emoji: "📖", gradient: "from-indigo-100 to-purple-50" },
      { name: "History & Social Studies", courses: "World History, US History, Government, Economics", emoji: "🌍", gradient: "from-violet-100 to-indigo-50" },
      { name: "World Languages", courses: "Spanish, French, Mandarin, Latin", emoji: "🌐", gradient: "from-indigo-100 to-violet-50" },
      { name: "Visual & Performing Arts", courses: "Studio Art, Music, Theater, Film Studies", emoji: "🎭", gradient: "from-violet-100 to-purple-50" },
      { name: "Technology", courses: "Computer Science, Robotics, Web Design, AI", emoji: "💻", gradient: "from-indigo-100 to-violet-50" },
      { name: "Physical Education", courses: "Fitness, Sports Medicine, Team Sports, Yoga", emoji: "⚽", gradient: "from-violet-100 to-indigo-50" },
      { name: "Electives", courses: "Journalism, Psychology, Photography, Engineering", emoji: "✨", gradient: "from-indigo-100 to-purple-50" },
    ],
  },
  examResults: {
    heading: "Proven Academic Excellence",
    description: "Our students consistently outperform district and national averages. Access individual results, school-wide reports, and historical data through the exam portal.",
    stats: [
      { label: "College Acceptance", value: "94%", icon: "🎓" },
      { label: "AP Pass Rate", value: "87%", icon: "📊" },
      { label: "National Merit", value: "32", icon: "🏅" },
      { label: "Avg SAT Score", value: "1380", icon: "✏️" },
    ],
    cta: "Access Exam Portal",
  },
  clubsAndSports: {
    heading: "Find Your Community",
    items: [
      { name: "Debate Team", desc: "Compete in regional and national debate tournaments.", emoji: "🎤", gradient: "from-indigo-100 to-violet-50" },
      { name: "Robotics Club", desc: "Design, build, and program competition robots.", emoji: "🤖", gradient: "from-violet-100 to-purple-50" },
      { name: "Student Council", desc: "Develop leadership skills and represent student voice.", emoji: "🗳️", gradient: "from-indigo-100 to-purple-50" },
      { name: "Basketball", desc: "JV and Varsity teams competing in the district league.", emoji: "🏀", gradient: "from-violet-100 to-indigo-50" },
      { name: "Yearbook Committee", desc: "Capture memories and design the school yearbook.", emoji: "📸", gradient: "from-indigo-100 to-violet-50" },
      { name: "Environmental Club", desc: "Sustainability projects, clean-ups, and awareness campaigns.", emoji: "🌱", gradient: "from-violet-100 to-purple-50" },
      { name: "Swim Team", desc: "Competitive swimming with top district rankings.", emoji: "🏊", gradient: "from-indigo-100 to-violet-50" },
      { name: "Drama Society", desc: "Fall plays, spring musicals, and theater workshops.", emoji: "🎭", gradient: "from-violet-100 to-indigo-50" },
      { name: "Chess Club", desc: "Strategic play, tournaments, and peer coaching.", emoji: "♟️", gradient: "from-indigo-100 to-purple-50" },
    ],
  },
  careerGuidance: {
    heading: "Your Future Starts Here",
    subtitle: "Comprehensive resources to help students navigate their path after graduation.",
    items: [
      { title: "College Counseling", desc: "One-on-one guidance on applications, essays, and financial aid.", icon: "📋" },
      { title: "Career Assessments", desc: "Discover your strengths and explore potential career paths.", icon: "🧠" },
      { title: "Internship Program", desc: "Gain real-world experience with local business partners.", icon: "💼" },
      { title: "Scholarship Database", desc: "Access hundreds of scholarship opportunities.", icon: "💰" },
      { title: "Resume Workshops", desc: "Build a standout resume for college and job applications.", icon: "📄" },
      { title: "Alumni Mentorship", desc: "Connect with successful graduates for guidance and advice.", icon: "🤝" },
    ],
  },
};

export default content;
