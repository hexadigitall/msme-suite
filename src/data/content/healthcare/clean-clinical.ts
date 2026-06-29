import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Trusted healthcare since 2005",
    headline: "Your Health, Our Priority",
    description: "Expert care from board-certified physicians in a modern, comfortable environment. Your well-being is our mission.",
    primaryCta: "Schedule Appointment",
    secondaryCta: "Meet Our Team",
    features: ["24/7 Availability", "200+ Specialists", "4.9★ Patient Rating"],
  },
  doctors: {
    heading: "Meet Our Physicians",
    subtitle: "Expert care from experienced doctors",
    doctors: [
      { name: "Dr. Sarah Mitchell", specialty: "Cardiology", exp: "15 years" },
      { name: "Dr. James Park", specialty: "Neurology", exp: "12 years" },
      { name: "Dr. Emily Chen", specialty: "Pediatrics", exp: "10 years" },
      { name: "Dr. Michael Torres", specialty: "Orthopedics", exp: "18 years" },
    ],
  },
  services: {
    heading: "Medical Services",
    subtitle: "Comprehensive care under one roof",
    services: [
      { name: "General Medicine", desc: "Comprehensive primary care for all ages" },
      { name: "Cardiology", desc: "Heart health assessments and treatment" },
      { name: "Neurology", desc: "Brain and nervous system care" },
      { name: "Pediatrics", desc: "Specialized care for children" },
      { name: "Orthopedics", desc: "Bone and joint health specialists" },
      { name: "Lab Services", desc: "On-site diagnostics and testing" },
    ],
  },
  insurance: {
    heading: "We Accept Most Major Insurance Plans",
    description: "We believe quality healthcare should be accessible. Our team works with a wide network of insurance providers to minimize your out-of-pocket costs.",
    plans: ["Blue Cross", "Aetna", "Cigna", "UnitedHealth", "Medicare", "Medicaid"],
    cta: "Verify Your Coverage →",
  },
  patientForms: {
    heading: "Simplify Your Visit With Digital Forms",
    description: "Complete your registration and medical history forms online before your appointment. Save time and minimize contact.",
    items: ["New patient registration", "Medical history questionnaire", "HIPAA consent forms", "Insurance information update"],
    cta: "Access Patient Portal",
  },
};

export default content;
