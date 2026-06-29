import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Skills for the real world",
    headline: "Build Real-World Skills",
    description: "Industry-aligned programs, hands-on labs, and direct job placement pathways. Your career starts here.",
    primaryCta: "Explore Programs",
    secondaryCta: "Virtual Tour",
    features: ["30+ Programs", "92% Placement", "200+ Partners"],
  },
  programFinder: {
    heading: "Find Your Program",
    subtitle: "Search our industry-aligned course catalog",
    placeholder: "Search programs...",
    items: [
      { name: "Mechanical Engineering", desc: "CAD, CNC, robotics & advanced manufacturing", duration: "3 years", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
      { name: "Electrical & Electronics", desc: "Power systems, automation & embedded design", duration: "3 years", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
      { name: "Information Technology", desc: "Networking, cybersecurity & cloud computing", duration: "2 years", icon: "M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
      { name: "Civil & Construction", desc: "Surveying, structural design & project mgmt", duration: "3 years", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
      { name: "Hospitality & Tourism", desc: "Hotel operations, event mgmt & culinary arts", duration: "2 years", icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A2.701 2.701 0 003 15.546M21 15.546v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6M21 15.546l-2.518-1.512M3 15.546l2.518-1.512" },
      { name: "Health Sciences", desc: "Nursing assistance, lab tech & pharmacy support", duration: "2 years", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
    ],
  },
  industryPartners: {
    heading: "Trusted by Leading Employers",
    subtitle: "200+ companies hire our graduates",
    items: ["TechCorp Industries", "MedTech Solutions", "GreenBuild Engineering", "AutoTech Group", "DataFlow Systems", "Culinary Craft Co."],
  },
  jobPlacement: {
    heading: "Proven Job Placement Record",
    description: "Our career services team works with industry partners to ensure graduates are job-ready from day one.",
    stats: [
      { label: "Overall Placement", value: 92 },
      { label: "Engineering", value: 95 },
      { label: "IT & Computing", value: 90 },
      { label: "Health Sciences", value: 88 },
      { label: "Hospitality", value: 85 },
    ],
    displayValue: "92%",
    displayLabel: "of graduates employed within 6 months",
    avgSalary: "$52k",
    avgSalaryLabel: "Avg. Starting Salary",
    partnersCount: "200+",
    partnersLabel: "Hiring Partners",
  },
  labFacilities: {
    heading: "Labs & Workshops",
    subtitle: "Train on industry-standard equipment",
    items: [
      { name: "Advanced Manufacturing Lab", desc: "CNC machines, 3D printers & robotics workstations", equip: "12 stations", gradient: "from-emerald-100 to-teal-50" },
      { name: "Electronics Workshop", desc: "Oscilloscopes, soldering stations & PCB fabrication", equip: "20 benches", gradient: "from-teal-100 to-emerald-50" },
      { name: "Computer & Networking Lab", desc: "Server racks, network simulators & cybersecurity tools", equip: "40 terminals", gradient: "from-emerald-50 to-teal-100" },
      { name: "Construction Trades Yard", desc: "Welding bays, carpentry shop & materials testing", equip: "15 stations", gradient: "from-teal-50 to-emerald-100" },
    ],
  },
};

export default content;
