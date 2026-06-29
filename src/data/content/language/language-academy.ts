import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Unlock the world through language",
    headline: "Speak a New",
    headlineSuffix: "Language Confidently.",
    description: "Structured courses from beginner to fluency with certified instructors, placement testing, and cultural immersion experiences.",
    primaryCta: "Take Placement Test",
    secondaryCta: "View Courses",
    features: ["12 Languages", "200+ Instructors", "CEFR Accredited"],
  },
  courseLevels: {
    heading: "From Beginner to Fluent",
    description: "CEFR-aligned levels with clear progression milestones",
    items: [
      { name: "Beginner (A1)", desc: "Basic greetings, introductions, and everyday expressions for complete beginners.", topics: ["Alphabet & sounds", "Basic greetings", "Numbers & colors", "Simple questions"], duration: "8 weeks" },
      { name: "Elementary (A2)", desc: "Build vocabulary and grammar for common situations like shopping, travel, and dining.", topics: ["Daily routines", "Shopping & dining", "Describing people", "Past tense basics"], duration: "8 weeks" },
      { name: "Intermediate (B1)", desc: "Handle conversations on familiar topics, express opinions, and navigate travel situations.", topics: ["Opinions & debate", "Future plans", "Narratives", "Cultural topics"], duration: "10 weeks" },
      { name: "Upper Intermediate (B2)", desc: "Fluently discuss abstract topics, understand native speakers, and write detailed texts.", topics: ["Abstract concepts", "Idiomatic language", "Formal writing", "Media analysis"], duration: "10 weeks" },
      { name: "Advanced (C1)", desc: "Express yourself spontaneously and fluently in academic and professional settings.", topics: ["Academic discourse", "Professional language", "Nuanced expression", "Persuasive writing"], duration: "12 weeks" },
      { name: "Mastery (C2)", desc: "Near-native fluency with sophisticated vocabulary, cultural references, and stylistic range.", topics: ["Literary analysis", "Specialized vocab", "Stylistic nuance", "Cultural fluency"], duration: "12 weeks" },
    ],
  },
  certificationPrep: {
    heading: "Exam Prep Programs",
    description: "Achieve international language certification with confidence",
    items: [
      { name: "DELE", language: "Spanish", org: "Instituto Cervantes", desc: "Official Spanish proficiency certification recognized worldwide.", levels: "A1\u2013C2" },
      { name: "DELF/DALF", language: "French", org: "French Ministry of Education", desc: "Internationally recognized French language diplomas.", levels: "A1\u2013C2" },
      { name: "Goethe-Zertifikat", language: "German", org: "Goethe-Institut", desc: "Official German language certification for all proficiency levels.", levels: "A1\u2013C2" },
      { name: "HSK", language: "Mandarin", org: "Hanban", desc: "Standard Chinese proficiency test for non-native speakers.", levels: "1\u20136" },
      { name: "JLPT", language: "Japanese", org: "Japan Foundation", desc: "Japanese-Language Proficiency Test for academic and work purposes.", levels: "N5\u2013N1" },
      { name: "IELTS/TOEFL", language: "English", org: "ETS / Cambridge", desc: "English proficiency certification for study abroad and immigration.", levels: "0\u20139 / 120" },
    ],
  },
  placementInfo: {
    heading: "Find Your Level",
    description: "Our adaptive placement test evaluates reading, writing, listening, and speaking skills to place you in the perfect level. No more wasting time in classes that are too easy or too hard.",
    features: ["25-minute adaptive assessment", "Four skill areas evaluated", "CEFR-aligned results", "Personalized study recommendations"],
    cta: "Take Free Placement Test",
  },
  culturalEvents: {
    heading: "Cultural Events Calendar",
    description: "Immerse yourself in language through culture and community",
    items: [
      { title: "Spanish Film Night", date: "Jul 14", time: "6pm\u20139pm", desc: "Screening of award-winning Spanish films with discussion in Spanish.", type: "Film" },
      { title: "French Conversation Circle", date: "Jul 19", time: "5pm\u20136:30pm", desc: "Guided conversation practice for intermediate French learners.", type: "Conversation" },
      { title: "German Culture Fair", date: "Jul 26", time: "11am\u20134pm", desc: "Food, music, and traditions from German-speaking countries.", type: "Cultural" },
      { title: "Mandarin Calligraphy Workshop", date: "Aug 2", time: "2pm\u20134pm", desc: "Learn the art of Chinese calligraphy with a master calligrapher.", type: "Workshop" },
      { title: "Japanese Tea Ceremony", date: "Aug 9", time: "1pm\u20133pm", desc: "Experience the traditional Japanese tea ceremony and its cultural significance.", type: "Cultural" },
      { title: "Polyglot Gathering", date: "Aug 16", time: "3pm\u20137pm", desc: "Meet fellow language enthusiasts and practice multiple languages.", type: "Social" },
    ],
  },
};

export default content;
