import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Est. 1972",
    headlineFirst: "Create Without",
    headlineSecond: "Boundaries",
    description: "A vibrant community of artists exploring painting, sculpture, printmaking, and digital art.",
    primaryCta: "View Portfolio",
    secondaryCta: "Our Studios",
    features: ["12 Studios", "40+ Faculty", "Annual Showcase"],
  },
  portfolioGallery: {
    heading: "Student & Faculty Work",
    subtitle: "Explore the depth of talent in our community",
    cta: "Full Gallery →",
    items: [
      { title: "Abstract Horizons", medium: "Oil on Canvas", size: "48×36in" },
      { title: "Urban Reflections", medium: "Mixed Media", size: "36×48in" },
      { title: "Botanical Dreams", medium: "Watercolor", size: "24×36in" },
      { title: "Steel & Stone", medium: "Sculpture", size: "72×24in" },
      { title: "Digital Landscapes", medium: "Digital Print", size: "40×30in" },
      { title: "Portrait Studies", medium: "Charcoal", size: "24×18in" },
      { title: "Kinetic Forms", medium: "Installation", size: "Variable" },
      { title: "Textile Stories", medium: "Fiber Art", size: "60×48in" },
    ],
  },
  exhibitionCalendar: {
    heading: "Exhibition Calendar",
    subtitle: "Plan your visit to our rotating gallery spaces",
    exhibitions: [
      { date: "Jul 8 – Aug 20", title: "Emerging Voices: Class of 2026", location: "Main Gallery", desc: "Graduating student thesis exhibition featuring works across all media" },
      { date: "Aug 25 – Sep 30", title: "Abstract Realities", location: "East Wing", desc: "Faculty group exhibition exploring abstraction in contemporary practice" },
      { date: "Oct 5 – Nov 15", title: "Art & Technology", location: "Digital Lab Gallery", desc: "Interactive digital installations and new media works" },
      { date: "Nov 20 – Jan 5", title: "Annual Juried Show", location: "All Galleries", desc: "Open call exhibition juried by leading art critics and curators" },
    ],
  },
  studioSpaces: {
    heading: "Our Studio Spaces",
    subtitle: "Professional-grade facilities built for creative exploration",
    studios: [
      { name: "Painting Studio", desc: "Natural light studio with easels and wash stations", capacity: "24 artists" },
      { name: "Sculpture Lab", desc: "Fully equipped with clay, wood, metal & plaster stations", capacity: "16 artists" },
      { name: "Printmaking", desc: "Presses for etching, screen printing & relief printing", capacity: "12 artists" },
      { name: "Digital Media Lab", desc: "Workstations with Adobe Creative Suite & Wacom tablets", capacity: "20 artists" },
    ],
  },
  residencyProgram: {
    heading: "Artist Residency Programs",
    subtitle: "Dedicated time and space to create your best work",
    residencies: [
      { name: "Emerging Artist Residency", duration: "3 months", support: "$5,000 stipend + studio", focus: "Early-career artists developing their practice" },
      { name: "International Exchange", duration: "6 months", support: "Travel + accommodation + materials", focus: "Collaboration with partner schools abroad" },
      { name: "Community Artist-in-Residence", duration: "4 months", support: "$8,000 stipend + materials budget", focus: "Public art projects engaging local communities" },
    ],
  },
};

export default content;
