import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "The early years matter most",
    headline: "Early",
    headlineSuffix: "Intervention Works.",
    description: "Nurturing developmental progress through early identification, family education, and personalized support programs.",
    primaryCta: "Check Milestones",
    secondaryCta: "Parent Resources",
    features: ["Ages 0\u20135", "3,000+ Families", "Early Detection"],
  },
  screeningInfo: {
    heading: "Developmental Screening",
    description: "Early detection is the first step to early intervention",
    items: [
      { name: "Ages & Stages Questionnaire", age: "2\u201360 months", desc: "Parent-completed developmental screening covering communication, gross motor, fine motor, problem-solving, and social skills.", duration: "15 min" },
      { name: "M-CHAT Autism Screening", age: "16\u201330 months", desc: "Modified Checklist for Autism in Toddlers \u2014 a validated screening tool for early autism detection.", duration: "10 min" },
      { name: "Developmental Assessment", age: "0\u20135 years", desc: "Comprehensive evaluation by a licensed professional assessing all developmental domains.", duration: "60 min" },
      { name: "Language & Communication Screen", age: "12\u201360 months", desc: "Early identification of speech and language delays with follow-up recommendations.", duration: "20 min" },
      { name: "Social-Emotional Check", age: "6\u201360 months", desc: "Assessment of social-emotional development, behavior, and parent-child interactions.", duration: "25 min" },
      { name: "Hearing & Vision Screening", age: "0\u20135 years", desc: "Age-appropriate hearing and vision checks to rule out sensory impairments.", duration: "20 min" },
    ],
  },
  parentEducation: {
    heading: "Empowering Parents",
    description: "Knowledge and tools to support your child\u2019s development",
    items: [
      { title: "Developmental Milestones Guide", desc: "What to expect at every age from birth to five years", type: "Guide" },
      { title: "Play-Based Learning Activities", desc: "Fun activities that support development across all domains", type: "Activity Kit" },
      { title: "Parenting Workshops", desc: "Free monthly workshops on early childhood development topics", type: "Workshops" },
      { title: "Nutrition & Development", desc: "How nutrition impacts early brain development and growth", type: "Guide" },
      { title: "Tantrums & Emotions Guide", desc: "Understanding and supporting your child\u2019s emotional development", type: "Workbook" },
      { title: "Sleep & Routine Builder", desc: "Establishing healthy sleep habits and daily routines for toddlers", type: "Template" },
    ],
  },
  milestoneChart: {
    heading: "Developmental Milestones",
    description: "Track your child\u2019s progress from birth to age five",
    items: [
      { age: "2 Months", items: ["Smiles at people", "Coos and makes sounds", "Follows faces with eyes", "Holds head up briefly"] },
      { age: "6 Months", items: ["Sits with support", "Babbles consonants", "Reaches for toys", "Recognizes familiar faces"] },
      { age: "12 Months", items: ["Crawls or scoots", "Says 'mama'/'dada'", "Points at things", "Stands holding furniture"] },
      { age: "18 Months", items: ["Walks independently", "Says 5\u201310 words", "Follows simple commands", "Plays pretend"] },
      { age: "2 Years", items: ["Runs and jumps", "Says 50+ words", "Uses two-word phrases", "Shows defiance"] },
      { age: "3 Years", items: ["Pedals a tricycle", "Says 200+ words", "Uses three-word sentences", "Plays with others"] },
      { age: "4 Years", items: ["Hops on one foot", "Tells stories", "Counts to 10", "Knows colors"] },
      { age: "5 Years", items: ["Skips and climbs", "Uses full sentences", "Writes name", "Follows rules"] },
    ],
  },
  referralNetwork: {
    heading: "Connected Care Network",
    description: "We connect families to trusted providers and services",
    items: [
      { name: "Pediatric Partners Network", desc: "Direct referrals to trusted pediatricians and family medicine providers.", response: "24 hours" },
      { name: "Early Childhood Education", desc: "Connect with preschools and early learning centers that specialize in inclusion.", response: "48 hours" },
      { name: "Specialized Therapy Providers", desc: "Referrals to speech, occupational, and physical therapists in your area.", response: "24 hours" },
      { name: "Family Support Services", desc: "Link to social services, support groups, and community resources.", response: "24 hours" },
      { name: "Mental Health Resources", desc: "Connections to child psychologists, counselors, and parent support.", response: "48 hours" },
      { name: "Financial Assistance Programs", desc: "Information on grants, insurance, and funding for early intervention.", response: "72 hours" },
    ],
  },
};

export default content;
