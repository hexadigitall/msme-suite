import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Now Enrolling · Ages 0–5",
    headline: "Nurture Their First Steps",
    description: "A warm, loving environment where your little one grows, learns, and thrives. Every moment is a chance to discover.",
    primaryCta: "Take a Tour",
    secondaryCta: "Our Programs",
    features: ["Licensed Care", "CPR Certified", "Nut-Free"],
  },
  dailyReports: {
    heading: "Today's Little Achievers",
    items: [
      { child: "Emma", age: "2 yrs", mood: "Happy", activities: "Finger painting, story time", meal: "Ate all lunch", nap: "1:30–3:00pm", gradient: "from-yellow-100 to-amber-50" },
      { child: "Liam", age: "3 yrs", mood: "Curious", activities: "Building blocks, nature walk", meal: "Most of lunch", nap: "1:00–2:45pm", gradient: "from-amber-100 to-orange-50" },
      { child: "Sophia", age: "1 yr", mood: "Playful", activities: "Sensory play, bubbles", meal: "Ate well", nap: "12:45–2:30pm", gradient: "from-yellow-100 to-orange-50" },
      { child: "Noah", age: "4 yrs", mood: "Energetic", activities: "Dance party, puzzle time", meal: "Ate all lunch", nap: "1:15–3:00pm", gradient: "from-amber-100 to-yellow-50" },
      { child: "Ava", age: "2 yrs", mood: "Focused", activities: "Water play, drawing", meal: "Most of snack", nap: "1:00–2:15pm", gradient: "from-orange-100 to-amber-50" },
      { child: "Mason", age: "3 yrs", mood: "Silly", activities: "Dress-up, music time", meal: "Ate well", nap: "12:30–2:00pm", gradient: "from-yellow-100 to-amber-50" },
    ],
  },
  photoGallery: {
    heading: "A Day at Little Sprouts",
    items: [
      { emoji: "🎨", label: "Art Time", gradient: "from-yellow-100 to-amber-50" },
      { emoji: "🌳", label: "Outdoor Play", gradient: "from-amber-100 to-orange-50" },
      { emoji: "📚", label: "Story Circle", gradient: "from-yellow-100 to-orange-50" },
      { emoji: "🧩", label: "Puzzle Fun", gradient: "from-amber-100 to-yellow-50" },
      { emoji: "🎵", label: "Music & Dance", gradient: "from-orange-100 to-amber-50" },
      { emoji: "🛏️", label: "Nap Time", gradient: "from-yellow-100 to-amber-50" },
      { emoji: "🍎", label: "Snack Break", gradient: "from-amber-100 to-orange-50" },
      { emoji: "🧪", label: "Sensory Play", gradient: "from-yellow-100 to-orange-50" },
    ],
  },
  enrollmentForm: {
    heading: "Start Your Journey",
    description: "Give your child the best start. Fill out the form and we'll get back to you within 24 hours to schedule a tour.",
    programOptions: ["Program of Interest", "Infant (0–12 months)", "Toddler (1–2 years)", "Preschool (3–4 years)", "Pre-K (4–5 years)"],
    buttonText: "Submit Enrollment Inquiry",
  },
  parentResources: {
    heading: "Support for Families",
    subtitle: "Tools and guides to support your child's early learning journey.",
    items: [
      { title: "Getting Started Guide", desc: "Everything you need to know for a smooth first week.", icon: "📋" },
      { title: "Daily Schedule", desc: "Our daily rhythm — naps, meals, learning, and play.", icon: "⏰" },
      { title: "Nutrition Menu", desc: "Weekly meal plans with allergy-friendly options.", icon: "🥗" },
      { title: "Milestone Tracker", desc: "Track your child's developmental milestones.", icon: "📈" },
      { title: "Parent Handbook", desc: "Policies, procedures, and everything in between.", icon: "📖" },
      { title: "Community Events", desc: "Family picnics, workshops, and celebration days.", icon: "🎉" },
    ],
  },
};

export default content;
