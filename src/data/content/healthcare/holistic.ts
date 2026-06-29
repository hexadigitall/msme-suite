import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Mind — Body — Spirit",
    headline: "Find Your Natural Balance",
    description: "Holistic wellness rooted in ancient wisdom and modern science. Nurture your whole self — mind, body, and spirit.",
    primaryCta: "Explore Services",
    secondaryCta: "Meet Practitioners",
    features: ["15+ Modalities", "Holistic Approach", "Certified Practitioners"],
  },
  servicesMenu: {
    heading: "Holistic Services",
    subtitle: "Ancient wisdom meets modern wellness",
    services: [
      { name: "Acupuncture", desc: "Ancient Chinese healing through precise meridian stimulation" },
      { name: "Massage Therapy", desc: "Therapeutic touch to release tension and restore flow" },
      { name: "Herbal Medicine", desc: "Plant-based remedies tailored to your constitution" },
      { name: "Yoga & Meditation", desc: "Mindful movement and stillness for inner harmony" },
      { name: "Nutritional Counseling", desc: "Whole-food based guidance for optimal vitality" },
      { name: "Energy Healing", desc: "Reiki and subtle energy work to balance your field" },
    ],
  },
  practitionersBio: {
    heading: "Meet Your Practitioners",
    subtitle: "Certified, compassionate, and deeply knowledgeable",
    practitioners: [
      { name: "Anika Patel", role: "Licensed Acupuncturist", bio: "15 years of experience in traditional Chinese medicine" },
      { name: "James Rivera", role: "Massage Therapist", bio: "Specializing in deep tissue and myofascial release" },
      { name: "Luna Kim", role: "Herbalist & Nutritionist", bio: "Certified clinical herbalist with a focus on gut health" },
    ],
  },
  workshopCalendar: {
    heading: "Workshops & Events",
    subtitle: "Deepen your practice with our community",
    workshops: [
      { name: "Full Moon Meditation", date: "Jul 15", time: "7:00 PM", spots: "12 left" },
      { name: "Herbal Remedies for Stress", date: "Jul 20", time: "10:00 AM", spots: "8 left" },
      { name: "Yoga for Beginners", date: "Jul 22", time: "9:00 AM", spots: "20 left" },
      { name: "Nutrition & Gut Health", date: "Jul 28", time: "2:00 PM", spots: "15 left" },
      { name: "Reiki Level 1 Training", date: "Aug 5", time: "10:00 AM", spots: "6 left" },
      { name: "Sound Bath Healing", date: "Aug 10", time: "6:30 PM", spots: "10 left" },
    ],
  },
  wellnessBlog: {
    heading: "Articles & Insights",
    subtitle: "Wisdom for your wellness journey",
    posts: [
      { title: "The Healing Power of Adaptogenic Herbs", date: "Jun 20", read: "5 min" },
      { title: "5 Morning Rituals for Balanced Energy", date: "Jun 15", read: "4 min" },
      { title: "Understanding Your Dosha: A Beginner's Guide", date: "Jun 10", read: "7 min" },
    ],
  },
};

export default content;
