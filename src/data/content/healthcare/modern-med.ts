import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Healthcare — reimagined for the digital age",
    headline: "The Future of Healthcare Is Here",
    description: "Connect with providers, access your data, and manage your health — all from one intelligent platform.",
    primaryCta: "Start Telemedicine",
    secondaryCta: "Download App",
    features: ["50K+ Patients", "4.8★ Rating", "99% Uptime"],
  },
  telemedicinePortal: {
    heading: "Your Health, Anywhere",
    subtitle: "Connect with your care team from anywhere, anytime",
    link: "Launch Portal →",
    features: [
      { name: "Video Consultations", desc: "Face-to-face with your provider from anywhere" },
      { name: "Secure Messaging", desc: "HIPAA-compliant chat with your care team" },
      { name: "Prescription Refills", desc: "Request renewals with one tap" },
      { name: "Lab Results", desc: "View your results as soon as they're ready" },
    ],
  },
  dashboard: {
    heading: "Your Health at a Glance",
    subtitle: "Real-time insights into your health journey",
    stats: [
      { label: "Appointments", value: "12", change: "+3 this month" },
      { label: "Messages", value: "5", change: "2 unread" },
      { label: "Prescriptions", value: "3", change: "1 refill needed" },
      { label: "Lab Results", value: "2", change: "1 new result" },
    ],
  },
  appPromo: {
    heading: "Your Health in Your Pocket",
    description: "Book appointments, message your provider, view results, and manage prescriptions — all from our award-winning mobile app.",
    features: ["Instant video consultations", "Push notification reminders", "Secure health record access", "Family account sharing"],
    storeLinks: ["App Store", "Google Play"],
  },
  aiChatbot: {
    heading: "Meet Your Intelligent Health Assistant",
    subtitle: "AI Assistant",
    description: "Our AI-powered chatbot can answer health questions, schedule appointments, check symptoms, and guide you to the right care — 24/7.",
    features: ["Symptom checker with smart triage", "Instant appointment scheduling", "Medication reminders & info", "24/7 availability — no waiting"],
    cta: "Try MedAI Now",
  },
};

export default content;
