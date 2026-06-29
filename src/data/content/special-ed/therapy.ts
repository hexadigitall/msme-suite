import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Professional pediatric therapy",
    headline: "Care That",
    headlineSuffix: "Connects.",
    description: "Comprehensive therapy services for children and families in a calming, supportive environment designed for healing and growth.",
    primaryCta: "Schedule a Visit",
    secondaryCta: "Meet Our Team",
    features: ["15+ Years", "2,500+ Children", "Licensed Therapists"],
  },
  therapyServices: {
    heading: "Therapy Services",
    description: "Comprehensive care tailored to each child\u2019s unique needs",
    items: [
      { name: "Speech-Language Therapy", age: "2\u201318", desc: "Evidence-based intervention for articulation, language, fluency, and social communication.", features: ["Certified SLP", "Play-based", "Augmentative comm", "Family coaching"] },
      { name: "Occupational Therapy", age: "2\u201318", desc: "Sensory integration, fine motor skills, and daily living skills for independence.", features: ["Sensory gym", "Motor planning", "Self-regulation", "School readiness"] },
      { name: "Physical Therapy", age: "2\u201318", desc: "Gross motor development, strength, coordination, and mobility support.", features: ["Gait training", "Balance work", "Strengthening", "Adaptive equipment"] },
      { name: "Behavioral Therapy", age: "3\u201318", desc: "Positive behavior support using ABA principles and social-emotional learning.", features: ["ABA therapy", "Social skills", "Behavior plans", "Parent training"] },
      { name: "Feeding Therapy", age: "2\u201312", desc: "Support for picky eating, oral motor delays, and feeding aversions.", features: ["Sensory feeding", "Oral motor", "Nutrition guidance", "Home program"] },
      { name: "Counseling Services", age: "5\u201318", desc: "Individual and group counseling for anxiety, emotional regulation, and social skills.", features: ["Play therapy", "CBT techniques", "Group sessions", "Family support"] },
    ],
  },
  therapistProfiles: {
    heading: "Meet Our Team",
    description: "Licensed professionals dedicated to your child\u2019s success",
    items: [
      { name: "Dr. Amanda Foster", title: "Clinical Director, SLP", credentials: "CCC-SLP, PhD", desc: "Specializes in pediatric speech and language disorders with 18 years of experience." },
      { name: "Ryan Mitchell", title: "Occupational Therapist", credentials: "OTR/L", desc: "Expert in sensory integration and fine motor development for early childhood." },
      { name: "Dr. Lisa Chen", title: "Physical Therapist", credentials: "DPT, Board-Certified", desc: "Pediatric PT specialist focused on gross motor milestones and mobility." },
      { name: "Maria Garcia", title: "Behavioral Therapist", credentials: "BCBA", desc: "Board-certified behavior analyst with expertise in autism support." },
      { name: "Dr. James Wright", title: "Pediatric Counselor", credentials: "PhD, LPC", desc: "Child and adolescent counselor specializing in anxiety and emotional regulation." },
      { name: "Sarah Thompson", title: "Feeding Specialist", credentials: "OTR/L, Feeding Cert", desc: "Certified feeding therapist helping children with oral aversions and picky eating." },
    ],
  },
  assessmentTools: {
    heading: "Assessment Tools",
    description: "Comprehensive evaluations to understand your child\u2019s needs",
    items: [
      { name: "Speech & Language Eval", age: "2\u201318", duration: "90 min", desc: "Comprehensive assessment of articulation, language comprehension, and expressive communication." },
      { name: "Occupational Therapy Eval", age: "2\u201318", duration: "90 min", desc: "Evaluation of fine motor skills, sensory processing, visual-motor integration, and self-care." },
      { name: "Physical Therapy Eval", age: "2\u201318", duration: "60 min", desc: "Assessment of gross motor skills, strength, balance, coordination, and mobility." },
      { name: "Behavioral Assessment", age: "3\u201318", duration: "120 min", desc: "Functional behavior assessment with direct observation and parent interviews." },
      { name: "Feeding & Swallow Eval", age: "2\u201312", duration: "60 min", desc: "Clinical assessment of oral motor function, feeding behaviors, and swallowing safety." },
      { name: "Developmental Screening", age: "0\u20135", duration: "45 min", desc: "Early identification of developmental delays across all major domains." },
    ],
  },
  insuranceInfo: {
    heading: "Insurance & Billing",
    description: "We accept a wide range of insurance plans and work with families to maximize their coverage. Our billing team handles the paperwork so you can focus on your child\u2019s progress.",
    plans: ["Aetna", "Blue Cross", "Cigna", "United Healthcare", "Medicaid", "Tricare"],
    features: ["Free insurance verification", "Flexible payment plans", "Sliding scale fees available"],
    cta: "Verify Benefits",
  },
};

export default content;
