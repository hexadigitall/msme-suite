import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Excellence in Education · Pre-K to Grade 5",
    headline: "Where Curiosity Thrives",
    description: "A vibrant community where young learners discover their potential through engaging academics, creative arts, and meaningful connections.",
    primaryCta: "Take a Tour",
    secondaryCta: "Learn More",
    features: ["Accredited", "STEM Focus", "Arts Rich"],
  },
  academicCalendar: {
    heading: "2025–2026 at a Glance",
    items: [
      { name: "September", events: ["First Day of School", "Back to School Night", "Fall Assessments Begin"] },
      { name: "October", events: ["Parent-Teacher Conferences", "Harvest Festival", "Book Fair Week"] },
      { name: "November", events: ["Science Fair", "Thanksgiving Break", "Progress Reports"] },
      { name: "December", events: ["Winter Concert", "Holiday Break", "Year-End Projects"] },
      { name: "January", events: ["New Semester Begins", "Reading Challenge", "STEM Week"] },
      { name: "February", events: ["100th Day Celebration", "Art Showcase", "Kindness Week"] },
    ],
  },
  afterSchoolPrograms: {
    heading: "More to Explore",
    items: [
      { name: "Coding Club", age: "Grades 2–5", desc: "Learn programming basics through fun interactive games and projects.", emoji: "💻", gradient: "from-sky-100 to-blue-50" },
      { name: "Art Studio", age: "Grades K–5", desc: "Explore painting, drawing, sculpture, and mixed media.", emoji: "🎨", gradient: "from-blue-100 to-cyan-50" },
      { name: "Chess Masters", age: "Grades 1–5", desc: "Develop strategic thinking and problem-solving through chess.", emoji: "♟️", gradient: "from-sky-100 to-cyan-50" },
      { name: "Soccer Stars", age: "Grades K–5", desc: "Build teamwork, coordination, and sportsmanship on the field.", emoji: "⚽", gradient: "from-blue-100 to-sky-50" },
      { name: "Science Explorers", age: "Grades 2–5", desc: "Hand-on experiments and discoveries in our STEM lab.", emoji: "🔬", gradient: "from-cyan-100 to-blue-50" },
      { name: "Drama Club", age: "Grades 1–5", desc: "Creative expression through theater, improv, and storytelling.", emoji: "🎭", gradient: "from-sky-100 to-blue-50" },
    ],
  },
  newsFeed: {
    heading: "Latest Updates",
    items: [
      { title: "Bright Minds Named Top Elementary School in the Region", date: "May 15, 2026", tag: "Awards", gradient: "from-sky-200 to-blue-100" },
      { title: "Fifth Graders Showcase Award-Winning Science Projects", date: "April 28, 2026", tag: "STEM", gradient: "from-blue-200 to-cyan-100" },
      { title: "New Outdoor Learning Pavilion Opens This Fall", date: "April 10, 2026", tag: "Campus", gradient: "from-sky-100 to-cyan-200" },
      { title: "Parent-Teacher Conferences: Sign Up Now", date: "March 22, 2026", tag: "Parents", gradient: "from-cyan-100 to-blue-200" },
      { title: "Spring Art Show: Celebrating Student Creativity", date: "March 8, 2026", tag: "Arts", gradient: "from-blue-100 to-sky-200" },
      { title: "Summer Camp Registration Now Open", date: "February 20, 2026", tag: "Programs", gradient: "from-sky-200 to-blue-100" },
    ],
  },
  parentPortal: {
    heading: "Stay Connected",
    description: "Access grades, attendance, school announcements, and communicate with teachers — all in one place.",
    features: [
      { icon: "📊", title: "Grades & Progress", desc: "Real-time access to report cards and assessments." },
      { icon: "📅", title: "Attendance Tracker", desc: "View attendance records and request absences." },
      { icon: "💬", title: "Teacher Messaging", desc: "Direct communication with your child's teachers." },
    ],
    cta: "Log In to Portal",
  },
};

export default content;
