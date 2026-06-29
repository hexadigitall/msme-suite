import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "A world of opportunity",
    headline: "Global Roots. Global Reach.",
    description: "An internationally accredited education that prepares students to thrive anywhere in the world.",
    primaryCta: "Schedule a Tour",
    secondaryCta: "Download Prospectus",
    features: ["IB & IGCSE Accredited", "40+ Nationalities", "95% IB Pass Rate"],
  },
  curriculumOverview: {
    heading: "World-Class Academic Programs",
    subtitle: "Internationally recognized curricula from early years to diploma",
    items: [
      { name: "IB Diploma Programme", age: "Ages 16–19", desc: "Rigorous two-year programme recognized by top universities worldwide. Emphasis on critical thinking, research, and community service.", features: ["6 subject groups", "Theory of Knowledge", "Extended Essay", "Creativity, Activity, Service"] },
      { name: "IGCSE", age: "Ages 14–16", desc: "Internationally benchmarked pre-university curriculum with broad subject choice and flexible pathways.", features: ["70+ subjects", "Core & extended", "Practical assessments", "Global recognition"] },
      { name: "Primary Years (PYP)", age: "Ages 3–11", desc: "Inquiry-based framework that develops young students as active, caring lifelong learners.", features: ["Transdisciplinary themes", "Student-led inquiry", "Portfolio assessment", "Action & reflection"] },
      { name: "Middle Years (MYP)", age: "Ages 11–16", desc: "Holistic framework that bridges primary education and the IB Diploma with real-world connections.", features: ["8 subject groups", "Community project", "Interdisciplinary units", "Approaches to learning"] },
    ],
  },
  languagePrograms: {
    heading: "Multilingual Education",
    subtitle: "Six languages taught by native speakers",
    items: [
      { name: "English", level: "Native", desc: "Academic English across all subjects with EAL support", flag: "EN" },
      { name: "French", level: "Fluency", desc: "Francophone literature, culture & conversation", flag: "FR" },
      { name: "Mandarin Chinese", level: "Proficiency", desc: "HSK-aligned program with cultural immersion", flag: "ZH" },
      { name: "Spanish", level: "Proficiency", desc: "Latin American & European Spanish tracks", flag: "ES" },
      { name: "German", level: "Intermediate", desc: "Goethe-Institut aligned curriculum", flag: "DE" },
      { name: "Arabic", level: "Intermediate", desc: "Modern Standard Arabic & regional dialects", flag: "AR" },
    ],
  },
  admissionsProcess: {
    heading: "Your Journey Starts Here",
    description: "Our rolling admissions process welcomes students throughout the year. We accept applications from all nationalities and backgrounds.",
    steps: [
      { step: "01", title: "Submit Inquiry", desc: "Fill out our online inquiry form or contact our admissions office directly to express your interest." },
      { step: "02", title: "School Tour", desc: "Visit our campus, meet our faculty, and experience our international learning environment firsthand." },
      { step: "03", title: "Assessment Day", desc: "Students participate in age-appropriate academic and language assessments to determine placement." },
      { step: "04", title: "Offer & Enrollment", desc: "Receive your offer letter, complete enrollment documents, and join the Global Academy community." },
    ],
    cta: "Apply Now",
  },
  globalAlumni: {
    heading: "Our Global Alumni Network",
    subtitle: "3,000+ alumni across 40+ countries",
    items: [
      { city: "London", count: 120, x: "20%", y: "25%" },
      { city: "New York", count: 95, x: "12%", y: "22%" },
      { city: "Toronto", count: 68, x: "10%", y: "18%" },
      { city: "Sydney", count: 52, x: "87%", y: "55%" },
      { city: "Singapore", count: 45, x: "82%", y: "38%" },
      { city: "Dubai", count: 38, x: "60%", y: "30%" },
      { city: "Shanghai", count: 42, x: "88%", y: "25%" },
      { city: "Paris", count: 35, x: "48%", y: "20%" },
      { city: "Tokyo", count: 28, x: "92%", y: "22%" },
      { city: "Cape Town", count: 22, x: "55%", y: "62%" },
    ],
  },
};

export default content;
