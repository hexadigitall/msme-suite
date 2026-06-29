import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Product Designer",
    headline: "Design that speaks volumes",
    description: "I craft digital experiences that blend aesthetics with purpose. Every pixel has a reason to exist.",
    primaryCta: "View Projects",
    secondaryCta: "Get in Touch",
  },
  filterBar: {
    items: ["All", "Branding", "UI/UX", "Dev"],
  },
  projectGrid: {
    items: [
      { title: "Horizon", category: "Branding", year: "2026" },
      { title: "Drift", category: "UI/UX", year: "2026" },
      { title: "Pulse", category: "Dev", year: "2025" },
      { title: "Mosaic", category: "Branding", year: "2025" },
      { title: "Echo", category: "UI/UX", year: "2025" },
      { title: "Vertex", category: "Dev", year: "2024" },
      { title: "Flux", category: "Branding", year: "2024" },
      { title: "Nova", category: "UI/UX", year: "2024" },
    ],
    lightboxDescription: "A deep dive into the design process, challenges, and solutions that shaped this project.",
  },
  about: {
    heading: "Every line of code, every pixel placed with purpose",
    description: "With over a decade of experience in product design and development, I help brands turn complex ideas into intuitive, beautiful digital products.",
    stats: [
      { num: "10+", label: "Years Experience" },
      { num: "120+", label: "Projects Delivered" },
      { num: "48+", label: "Happy Clients" },
      { num: "12", label: "Awards Won" },
    ],
  },
};

export default content;
