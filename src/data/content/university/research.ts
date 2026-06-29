import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "R1 Research University · Global Impact",
    headlineFirst: "Discover.",
    headlineSecond: "Innovate.",
    headlineThird: "Lead.",
    description: "A world-class research university where groundbreaking discoveries meet real-world impact. 200+ research centers across every discipline.",
    primaryCta: "Explore Research",
    secondaryCta: "View Publications",
    features: ["200+ Labs", "45K Students", "$2.3B R&D"],
  },
  researchLabs: {
    heading: "Centers of Excellence",
    subtitle: "200+ research labs pushing the boundaries of knowledge",
    cta: "All Labs →",
    labs: [
      { name: "AI & Machine Learning Lab", desc: "Neural networks, deep learning, and ethical AI frameworks" },
      { name: "Quantum Computing Center", desc: "Quantum algorithms, error correction, and hardware" },
      { name: "Climate Research Institute", desc: "Climate modeling, renewable energy, and sustainability" },
      { name: "Genomics & Bioengineering", desc: "CRISPR, synthetic biology, and personalized medicine" },
      { name: "Space Sciences Lab", desc: "Astrophysics, planetary science, and satellite tech" },
      { name: "Neuroscience Institute", desc: "Brain mapping, cognition, and neural interfaces" },
    ],
  },
  publicationFeed: {
    heading: "Latest Research",
    subtitle: "Peer-reviewed publications from our faculty and labs",
    cta: "All Publications →",
    articles: [
      { title: "Quantum Error Correction Breakthrough Could Enable Fault-Tolerant Computing", journal: "Nature Physics", date: "June 2026", tag: "Physics" },
      { title: "Novel AI Model Predicts Protein Folding with 99.2% Accuracy", journal: "Science", date: "May 2026", tag: "AI" },
      { title: "Global Climate Tipping Points May Arrive Earlier Than Projected", journal: "Nature Climate Change", date: "May 2026", tag: "Climate" },
      { title: "New CRISPR Technique Enables Precision Gene Editing in Neurons", journal: "Cell", date: "April 2026", tag: "Genomics" },
      { title: "JWST Data Reveals Unexpected Galaxy Formation in Early Universe", journal: "Astrophysical Journal", date: "April 2026", tag: "Space" },
      { title: "Brain-Computer Interface Restores Speech for ALS Patients", journal: "New England Journal of Medicine", date: "March 2026", tag: "Neuroscience" },
    ],
  },
  innovationHub: {
    heading: "From Lab to World",
    description: "Our innovation ecosystem transforms research into real-world solutions through startup incubation, technology transfer, and industry partnerships.",
    cta: "Explore Innovation",
    hubs: [
      { name: "Startup Incubator", desc: "Faculty and student ventures from lab to market", stat: "120+ startups launched" },
      { name: "Technology Transfer", desc: "Patent filing, licensing, and industry partnerships", stat: "450+ patents filed" },
      { name: "Maker Space", desc: "Prototyping lab with 3D printers, CNC, and electronics", stat: "8,000 sq ft facility" },
      { name: "Data Science Hub", desc: "High-performance computing and data analytics services", stat: "50+ research groups supported" },
    ],
    visualTitle: "Innovation in Action",
    visualSubtitle: "120+ startups, 450+ patents",
  },
  globalPartners: {
    heading: "Collaborating Worldwide",
    subtitle: "Joint research initiatives with leading institutions across 5 continents",
    partners: [
      { name: "ETH Zurich", country: "Switzerland" },
      { name: "University of Tokyo", country: "Japan" },
      { name: "Max Planck Society", country: "Germany" },
      { name: "Tsinghua University", country: "China" },
      { name: "University of Cambridge", country: "United Kingdom" },
      { name: "MIT", country: "United States" },
    ],
  },
};

export default content;
