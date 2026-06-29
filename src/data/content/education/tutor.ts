import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "One-on-One Learning",
    headline: "Personalized Academic Success",
    description: "Expert tutors tailored to your learning style. Build confidence, improve grades, and achieve your goals.",
    primaryCta: "Find Your Tutor",
    secondaryCta: "View Subjects",
    features: ["50+ Expert Tutors", "1,000+ Students", "4.9★ Rating"],
  },
  subjectListing: {
    heading: "Everything We Teach",
    subtitle: "From core academics to exam preparation",
    items: [
      { name: "Mathematics", desc: "Algebra, calculus, geometry & statistics", icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
      { name: "English & Literature", desc: "Reading comprehension, writing & analysis", icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" },
      { name: "Science", desc: "Biology, chemistry & physics lab support", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
      { name: "Foreign Languages", desc: "Spanish, French, Mandarin & more", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
      { name: "History & Geography", desc: "World history, civics & map skills", icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" },
      { name: "Exam Prep", desc: "SAT, ACT, GCSE & entrance exams", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
    ],
  },
  studentTestimonials: {
    heading: "Success Stories",
    subtitle: "Hear from our students and their families",
    items: [
      { name: "Sarah M.", parent: "Parent of high school student", text: "My daughter's math grade went from a C to an A- in just two months. The tutor was patient, knowledgeable, and truly invested in her success." },
      { name: "James K.", parent: "College prep student", text: "The SAT prep course was incredible. I improved my score by 240 points and got into my dream school. The strategies were game-changing." },
      { name: "Lisa T.", parent: "Parent of middle schooler", text: "Our son actually looks forward to tutoring sessions. His confidence has grown tremendously, and his teachers have noticed the difference." },
    ],
  },
  scheduleBooking: {
    heading: "Book Your Session",
    subtitle: "Find a time that works for you",
  },
  pricingPlans: {
    heading: "Simple, Transparent Pricing",
    subtitle: "No hidden fees — pay only for what you need",
    plans: [
      { name: "Starter", price: "$29", per: "per hour", desc: "Perfect for occasional homework help", features: ["One subject", "Weekly scheduling", "Email support", "Free assessment"] },
      { name: "Standard", price: "$49", per: "per hour", desc: "Most popular for regular tutoring", features: ["Up to 3 subjects", "Flexible scheduling", "Priority support", "Progress reports", "Homework help"], popular: true },
      { name: "Premium", price: "$79", per: "per hour", desc: "For comprehensive academic support", features: ["Unlimited subjects", "Daily availability", "Dedicated tutor", "Exam prep included", "College counseling", "24/7 messaging"] },
    ],
  },
};

export default content;
