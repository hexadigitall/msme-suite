import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Every child can learn",
    headline: "Inclusive Learning",
    headlineSuffix: "for Every Child.",
    description: "Evidence-based special education programs designed to meet each child where they are and help them thrive.",
    primaryCta: "Explore Programs",
    secondaryCta: "Family Resources",
    features: ["1,200+ Families", "98% Retention", "Licensed Providers"],
  },
  programs: {
    heading: "Comprehensive Support",
    description: "Evidence-based programs for every stage of development",
    items: [
      { name: "Individualized Education Plan", age: "All Ages", desc: "Custom learning plans tailored to each child\u2019s unique needs, strengths, and goals.", features: ["Personalized goals", "Regular assessments", "Family collaboration", "Progress tracking"] },
      { name: "Speech & Language Therapy", age: "3\u201318", desc: "Targeted support for communication, articulation, social language, and literacy skills.", features: ["Certified SLP", "One-on-one sessions", "Augmentative tools", "Home practice kits"] },
      { name: "Behavioral Support", age: "All Ages", desc: "Positive behavioral interventions and strategies to support social-emotional development.", features: ["ABA principles", "Behavior plans", "Social skills groups", "Parent training"] },
      { name: "Occupational Therapy", age: "3\u201318", desc: "Fine motor, sensory integration, and daily living skills to promote independence.", features: ["Sensory integration", "Motor planning", "Self-care skills", "School readiness"] },
      { name: "Academic Tutoring", age: "6\u201318", desc: "Structured academic support in reading, writing, and math with specialized strategies.", features: ["Multi-sensory", "Assistive tech", "Homework support", "Test accommodations"] },
      { name: "Transition Planning", age: "14\u201322", desc: "Preparation for post-secondary education, employment, and independent living.", features: ["Career exploration", "Life skills", "Community connections", "Advocacy training"] },
    ],
  },
  successStories: {
    heading: "Families Share Their Journey",
    description: "Real stories of growth, progress, and hope",
    items: [
      { name: "The Martinez Family", child: "Lucas, age 8", quote: "InclusiveLearn gave our son the tools to express himself. His progress in speech therapy has been remarkable." },
      { name: "The Chen Family", child: "Aria, age 12", quote: "The behavioral support program transformed our daughter\u2019s confidence. She\u2019s thriving in ways we never imagined." },
      { name: "The Williams Family", child: "Jordan, age 16", quote: "Transition planning opened doors we didn\u2019t know existed. Jordan now has a clear path to college." },
      { name: "The Patel Family", child: "Sophie, age 6", quote: "Starting early intervention through InclusiveLearn was the best decision we ever made for our daughter." },
    ],
  },
  familyResources: {
    heading: "Family Resource Center",
    description: "Tools, guides, and support for your family\u2019s journey",
    items: [
      { title: "Understanding IEPs", desc: "A comprehensive guide to Individualized Education Programs", type: "Guide" },
      { title: "Parent Advocacy Toolkit", desc: "Resources to help you advocate effectively for your child", type: "Toolkit" },
      { title: "Developmental Milestones", desc: "Track developmental progress from early childhood through adolescence", type: "Chart" },
      { title: "Community Support Groups", desc: "Connect with other families navigating special education", type: "Directory" },
      { title: "Financial Assistance Guide", desc: "Information on grants, scholarships, and funding options", type: "Guide" },
      { title: "Transition to Adulthood", desc: "Planning tools for post-secondary education and independent living", type: "Workbook" },
    ],
  },
  referralPortal: {
    heading: "Refer a Family",
    description: "Know a family who could benefit from our services? Submit a referral and our team will reach out within 24 hours.",
    buttonText: "Submit Referral",
  },
};

export default content;
