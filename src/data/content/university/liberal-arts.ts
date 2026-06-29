import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Liberal Arts · Est. 1834",
    headlineFirst: "Think Critically,",
    headlineSecond: "Live Intentionally",
    description: "A rigorous liberal arts education that cultivates curiosity, creativity, and moral courage. Where great minds find their voice.",
    primaryCta: "Schedule a Visit",
    secondaryCta: "Request Info",
    features: ["Top 5% Liberal Arts", "40+ Majors", "12:1 Ratio"],
  },
  departments: {
    heading: "Explore Our Disciplines",
    subtitle: "40+ majors and programs across the humanities, sciences, and arts",
    cta: "All Departments →",
    items: [
      { name: "Philosophy", desc: "Ethics, logic, and the history of ideas" },
      { name: "Literature", desc: "World literature, creative writing, criticism" },
      { name: "History", desc: "Global and American history, historical methods" },
      { name: "Political Science", desc: "Governance, political theory, public policy" },
      { name: "Mathematics", desc: "Pure and applied math, statistics, logic" },
      { name: "Studio Arts", desc: "Painting, sculpture, photography, design" },
      { name: "Biology", desc: "Molecular biology, ecology, neuroscience" },
      { name: "Economics", desc: "Microeconomics, macroeconomics, econometrics" },
      { name: "Music", desc: "Performance, theory, composition, musicology" },
    ],
  },
  admissionsProcess: {
    heading: "Your Path to Meridian",
    description: "We seek students who are curious, motivated, and ready to engage deeply with the world of ideas.",
    cta: "Start Your Application",
    steps: [
      { step: "01", title: "Inquiry & Research", desc: "Complete our inquiry form and attend an information session." },
      { step: "02", title: "Campus Visit", desc: "Tour our historic campus, sit in on a class, and meet faculty." },
      { step: "03", title: "Application", desc: "Submit your application, transcripts, essays, and recommendations." },
      { step: "04", title: "Financial Aid", desc: "Apply for need-based aid and merit scholarships." },
      { step: "05", title: "Admission Decision", desc: "Receive your decision and join us for Admitted Students Day." },
    ],
    visualTitle: "Apply for Fall 2026",
    visualSubtitle: "Early decision deadline: November 1",
  },
  campusTour: {
    heading: "Explore Meridian",
    subtitle: "A stunning 200-acre campus where tradition meets modernity",
    cta: "Virtual Tour →",
    spots: [
      { name: "The Quad", desc: "Historic green at the heart of campus" },
      { name: "Browning Library", desc: "Over 500,000 volumes and rare collections" },
      { name: "Walsh Chapel", desc: "Iconic Gothic chapel for concerts and ceremonies" },
      { name: "Science Center", desc: "State-of-the-art labs and observatory" },
      { name: "Performing Arts Center", desc: "800-seat theater and rehearsal studios" },
      { name: "Dining Commons", desc: "Farm-to-table dining with global cuisine" },
    ],
  },
  facultySpotlight: {
    heading: "Meet Our Faculty",
    subtitle: "Nobel laureates, Guggenheim fellows, and devoted teachers",
    cta: "Full Directory →",
    faculty: [
      { name: "Dr. Catherine Reeves", title: "Professor of Philosophy", focus: "Ethics, Existentialism" },
      { name: "Prof. James Adebayo", title: "Associate Professor of History", focus: "African Diaspora Studies" },
      { name: "Dr. Yuki Tanaka", title: "Professor of Mathematics", focus: "Number Theory, Cryptography" },
      { name: "Prof. Maria Santos", title: "Professor of Studio Arts", focus: "Sculpture, Public Art" },
      { name: "Dr. Robert Chen", title: "Associate Professor of Biology", focus: "Neuroscience, Genetics" },
      { name: "Prof. Amara Okafor", title: "Professor of Music", focus: "Composition, Ethnomusicology" },
    ],
  },
};

export default content;
