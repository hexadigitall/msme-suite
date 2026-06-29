import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Boarding Academy · Est. 1920",
    headline: "Home. School. Community.",
    description: "A prestigious boarding academy where academic excellence meets tradition. Discover a community that feels like family.",
    primaryCta: "Take Virtual Tour",
    secondaryCta: "Request Info",
    features: ["186-acre campus", "30+ countries", "100+ years"],
  },
  campusTour: {
    heading: "Explore Our Grounds",
    subtitle: "186 acres of history, nature, and world-class facilities",
    items: [
      { name: "Main Hall", desc: "Grand dining hall and common area", icon: "🏛️", gradient: "from-stone-800 to-zinc-900" },
      { name: "Library", desc: "24,000-volume research library", icon: "📚", gradient: "from-zinc-800 to-stone-900" },
      { name: "Science Wing", desc: "8 state-of-the-art laboratories", icon: "🔬", gradient: "from-stone-800 to-zinc-900" },
      { name: "Chapel", desc: "Historic chapel for gatherings", icon: "⛪", gradient: "from-zinc-800 to-stone-900" },
      { name: "Athletics Center", desc: "Olympic-size pool, courts, fields", icon: "🏊", gradient: "from-stone-800 to-zinc-900" },
      { name: "Performing Arts", desc: "500-seat theater and rehearsal spaces", icon: "🎭", gradient: "from-zinc-800 to-stone-900" },
    ],
  },
  residentialLife: {
    heading: "A Home Away From Home",
    subtitle: "Living on campus is an integral part of the Stonebridge experience",
    items: [
      { title: "House System", desc: "Students belong to one of eight historic houses, fostering belonging and friendly competition.", icon: "🏠" },
      { title: "Dormitories", desc: "Single and double rooms with live-in faculty mentors in each residence hall.", icon: "🛏️" },
      { title: "Dining Hall", desc: "Family-style meals three times daily with dietary accommodation.", icon: "🍽️" },
      { title: "Weekend Activities", desc: "Hiking, cultural trips, movie nights, and off-campus excursions every weekend.", icon: "🎯" },
      { title: "Wellness Center", desc: "On-site health services, counseling, and a dedicated wellness team.", icon: "💚" },
      { title: "Evening Study", desc: "Supervised study halls Sunday through Thursday in every residence.", icon: "📖" },
    ],
  },
  applicationProcess: {
    heading: "Join Our Community",
    description: "Our admissions process is designed to get to know each applicant as an individual. We look for curiosity, character, and potential.",
    steps: [
      { step: "01", title: "Inquiry", desc: "Submit an inquiry form and receive our prospectus package." },
      { step: "02", title: "Campus Visit", desc: "Tour the campus, attend a class, and meet faculty and students." },
      { step: "03", title: "Entrance Exam", desc: "Complete our entrance assessment and submit transcripts." },
      { step: "04", title: "Interview", desc: "A personal interview with the admissions committee." },
      { step: "05", title: "Decision", desc: "Receive your admissions decision within two weeks." },
    ],
    cta: "Start Application",
  },
  alumniSpotlight: {
    heading: "Notable Alumni",
    subtitle: "Stonebridge graduates shape the world",
    items: [
      { name: "Dr. Elena Voss", title: "Physicist, CERN", era: "Class of 2002", icon: "🔬" },
      { name: "Marcus Chen", title: "CEO, NovaTech", era: "Class of 1998", icon: "💼" },
      { name: "Sarah Okonkwo", title: "UN Ambassador", era: "Class of 2005", icon: "🌍" },
      { name: "James Whitfield", title: "Pulitzer Prize Winner", era: "Class of 1995", icon: "📰" },
      { name: "Aiko Tanaka", title: "Concert Pianist", era: "Class of 2010", icon: "🎹" },
      { name: "David Park", title: "Olympic Gold Medalist", era: "Class of 2012", icon: "🥇" },
    ],
  },
};

export default content;
