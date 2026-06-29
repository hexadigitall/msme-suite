import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Est. 1985",
    headlineFirst: "Where Passion",
    headlineSecond: "Meets Precision",
    description: "World-class music education for all ages and skill levels. From classical to contemporary, discover your voice.",
    primaryCta: "Explore Programs",
    secondaryCta: "Meet Faculty",
    features: ["200+ Students", "30+ Faculty", "5 Ensembles"],
  },
  instrumentPrograms: {
    heading: "Our Instrument Programs",
    subtitle: "Comprehensive training across every instrument family",
    programs: [
      { name: "Piano & Keyboard", desc: "Classical, jazz & contemporary piano for all levels" },
      { name: "Strings", desc: "Violin, viola, cello & double bass instruction" },
      { name: "Voice & Choir", desc: "Vocal techniques, performance & choral ensembles" },
      { name: "Woodwinds & Brass", desc: "Flute, clarinet, saxophone, trumpet & more" },
      { name: "Percussion", desc: "Drums, marimba, timpani & orchestral percussion" },
      { name: "Theory & Composition", desc: "Music theory, harmony & songwriting" },
    ],
  },
  facultyProfiles: {
    heading: "Our Distinguished Faculty",
    subtitle: "Learn from world-class musicians and educators",
    faculty: [
      { name: "Dr. Elena Vasquez", role: "Piano Department Chair", bio: "Juilliard graduate with 20+ years of concert performance experience" },
      { name: "Marcus Chen", role: "Strings Program Director", bio: "Former principal violist of the Berlin Philharmonic" },
      { name: "Sarah Mitchell", role: "Voice & Choir Director", bio: "Metropolitan Opera soprano with a passion for teaching" },
      { name: "Prof. James Okafor", role: "Percussion & Theory", bio: "Award-winning composer and master percussionist" },
      { name: "Lena Park", role: "Woodwinds Instructor", bio: "Principal flutist and educator with 15 years of studio teaching" },
      { name: "Dr. Robert Kim", role: "Music Theory Chair", bio: "PhD in Musicology from Oxford, published author" },
    ],
  },
  recitalCalendar: {
    heading: "Upcoming Recitals",
    subtitle: "Mark your calendar for our season performances",
    cta: "Full Schedule →",
    recitals: [
      { date: "Jul 12", title: "Summer Strings Showcase", time: "7:00 PM", venue: "Concert Hall" },
      { date: "Jul 19", title: "Piano Department Recital", time: "6:30 PM", venue: "Recital Room A" },
      { date: "Jul 26", title: "Choral Evening: Voices United", time: "8:00 PM", venue: "Main Auditorium" },
      { date: "Aug 2", title: "Jazz & Contemporary Night", time: "7:30 PM", venue: "Black Box Theatre" },
      { date: "Aug 9", title: "Youth Ensemble Performance", time: "5:00 PM", venue: "Concert Hall" },
      { date: "Aug 16", title: "Faculty Gala Concert", time: "8:00 PM", venue: "Main Auditorium" },
    ],
  },
  practiceFacilities: {
    heading: "World-Class Facilities",
    subtitle: "Designed to inspire excellence in every note",
    facilities: [
      { name: "Practice Rooms", desc: "Soundproof individual rooms with Steinway pianos" },
      { name: "Concert Hall", desc: "300-seat venue with acoustics designed by Arup" },
      { name: "Recording Studio", desc: "Professional-grade recording and production suite" },
      { name: "Library & Archives", desc: "Extensive sheet music & reference collection" },
    ],
  },
};

export default content;
