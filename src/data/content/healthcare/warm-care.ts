import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Where Compassion Meets Care",
    headline: "Care That Feels Like Family",
    description: "Gentle, compassionate healthcare for every member of your family. We take the time to listen.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Virtual Tour",
  },
  services: {
    heading: "Compassionate Care for Every Stage",
    subtitle: "Gentle, personalized healthcare services",
    services: [
      { name: "Pediatric Care", desc: "Gentle, specialized care for children from infancy through adolescence" },
      { name: "Family Medicine", desc: "Comprehensive primary care for patients of all ages" },
      { name: "Wellness Checks", desc: "Annual physicals, immunizations, and preventive screenings" },
      { name: "Counseling", desc: "Mental health support in a safe, welcoming environment" },
    ],
  },
  testimonials: {
    heading: "What Our Families Say",
    items: [
      { name: "Amanda R.", role: "Parent of two", text: "Dr. Chen made my daughter feel so comfortable during her checkup. The whole team is incredibly patient and kind." },
      { name: "David L.", role: "Patient", text: "I've never felt so heard by a healthcare provider. They took the time to understand my concerns and explain everything." },
      { name: "Martha K.", role: "Senior patient", text: "The warm atmosphere immediately put me at ease. It doesn't feel like a clinic — it feels like a place that truly cares." },
    ],
  },
  virtualTour: {
    heading: "A Space Designed for Comfort",
    description: "From our cozy waiting room to our state-of-the-art treatment rooms, every detail is designed to put you at ease.",
    items: ["Kid-friendly play area with toys and books", "Private, quiet consultation rooms", "Warm lighting and calming colors throughout", "Accessible entrances and facilities"],
    cta: "Start Virtual Tour",
  },
  kidsCorner: {
    heading: "Kid-Friendly Resources",
    subtitle: "Making healthcare fun and less scary",
    items: [
      { emoji: "🩺", label: "Meet the Doctors" },
      { emoji: "🦷", label: "Dental Health" },
      { emoji: "🥦", label: "Healthy Eating" },
      { emoji: "🏃", label: "Stay Active" },
      { emoji: "😴", label: "Sleep Tips" },
      { emoji: "🧸", label: "Comfort Corner" },
    ],
  },
};

export default content;
