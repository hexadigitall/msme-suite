import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Open Access · Affordable Excellence",
    headlineFirst: "Your Future",
    headlineSecond: "Starts Here",
    description: "Affordable, accessible, and dedicated to your success. Whether you're starting college, changing careers, or learning for life — we're here for you.",
    primaryCta: "Explore Programs",
    secondaryCta: "Financial Aid",
    features: ["15K Students", "90+ Programs", "82% Transfer Rate"],
    visualTitle: "You Belong Here",
    visualSubtitle: "15,000 students and counting",
  },
  programPathways: {
    heading: "Find Your Path",
    subtitle: "90+ programs designed for transfer, career readiness, and personal growth",
    cta: "All Programs →",
    pathways: [
      { name: "Associate of Arts", desc: "Transfer-ready liberal arts foundation for university" },
      { name: "Associate of Science", desc: "STEM foundation for engineering, health, and tech" },
      { name: "Vocational & Technical", desc: "Hands-on training in skilled trades and technology" },
      { name: "Nursing & Health", desc: "RN, LPN, and allied health certification programs" },
      { name: "Business & IT", desc: "Accounting, administration, and information systems" },
      { name: "Liberal Arts & Humanities", desc: "Social sciences, communication, and education" },
      { name: "Culinary & Hospitality", desc: "Culinary arts, hotel management, and tourism" },
      { name: "Public Safety", desc: "Criminal justice, fire science, and emergency response" },
      { name: "Early Childhood Ed", desc: "Child development, preschool, and daycare certification" },
    ],
  },
  studentSupport: {
    heading: "You're Not Alone",
    subtitle: "Comprehensive support services to help you succeed in college and beyond",
    services: [
      { title: "Academic Advising", desc: "One-on-one guidance for course selection and degree planning." },
      { title: "Tutoring Center", desc: "Free peer tutoring in math, writing, science, and more." },
      { title: "Career Services", desc: "Resume building, job placement, and internship connections." },
      { title: "Financial Aid", desc: "Grants, scholarships, and work-study opportunities for all." },
      { title: "Counseling & Wellness", desc: "Mental health support, stress management, and crisis services." },
      { title: "Disability Services", desc: "Accessible learning accommodations and assistive technology." },
      { title: "Childcare Center", desc: "On-campus childcare for student parents at low cost." },
      { title: "Veterans Services", desc: "Dedicated support for military veterans and their families." },
    ],
  },
  transferGuidance: {
    heading: "Seamless Transfers",
    description: "82% of our students transfer successfully to four-year universities. Our articulation agreements make the path clear and affordable.",
    cta: "Transfer Resources",
    steps: [
      { step: "01", title: "Plan Early", desc: "Meet with an advisor to align coursework with transfer requirements." },
      { step: "02", title: "Articulation Agreements", desc: "We have guaranteed transfer pathways to 40+ four-year institutions." },
      { step: "03", title: "Complete Your AA/AS", desc: "Earn your associate degree with a GPA that meets transfer thresholds." },
      { step: "04", title: "Apply & Transition", desc: "We help with applications, scholarships, and campus transfer." },
    ],
    partnerTitle: "Partner Universities",
    partnerCount: "40+ guaranteed transfer pathways",
    universities: [
      { name: "State University" },
      { name: "City College" },
      { name: "Tech Institute" },
      { name: "Liberal Arts U" },
    ],
  },
  continuingEdCatalog: {
    heading: "Learn for Life",
    subtitle: "Career advancement courses, certificates, and personal enrichment",
    cta: "Full Catalog →",
    courses: [
      { name: "Digital Marketing Essentials", format: "Online · 8 weeks", price: "$299" },
      { name: "Project Management Professional", format: "Hybrid · 12 weeks", price: "$449" },
      { name: "Web Development Bootcamp", format: "Online · 16 weeks", price: "$599" },
      { name: "Medical Billing & Coding", format: "Online · 10 weeks", price: "$399" },
      { name: "Spanish for Professionals", format: "In-person · 6 weeks", price: "$199" },
      { name: "Graphic Design Certificate", format: "Online · 8 weeks", price: "$349" },
      { name: "Small Business Management", format: "Hybrid · 10 weeks", price: "$299" },
      { name: "ESL Advanced", format: "In-person · 12 weeks", price: "$149" },
    ],
  },
};

export default content;
