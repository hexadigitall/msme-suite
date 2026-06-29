import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Professional Home Services",
    headline: "Your Home, Well Cared For",
    description: "Professional cleaning, plumbing, electrical, and maintenance services. Book trusted pros in minutes.",
    primaryCta: "Book a Service",
    secondaryCta: "See Pricing",
    features: ["Trusted Pros", "Instant Booking", "Satisfaction Guaranteed"],
  },
  serviceOfferings: {
    heading: "What We Offer",
    description: "Professional home services at your fingertips",
    offerings: [
      { name: "Deep Cleaning", description: "Full home or office cleaning service", price: "From $120" },
      { name: "Plumbing", description: "Leaks, clogs, installations, and repairs", price: "From $85" },
      { name: "Electrical", description: "Wiring, fixtures, outlets, and safety checks", price: "From $95" },
      { name: "Moving Help", description: "Loading, unloading, and heavy lifting", price: "From $150" },
      { name: "Gardening", description: "Lawn care, pruning, and garden maintenance", price: "From $80" },
      { name: "Handyman", description: "General repairs, assembly, and odd jobs", price: "From $65" },
    ],
  },
  serviceAreas: {
    heading: "Where We Serve",
    description: "Fast response times across the metro area",
    zones: [
      { name: "Downtown", coverage: "Full coverage", eta: "30 min" },
      { name: "Westside", coverage: "Full coverage", eta: "45 min" },
      { name: "Eastside", coverage: "Limited coverage", eta: "60 min" },
      { name: "North Suburbs", coverage: "Full coverage", eta: "45 min" },
      { name: "South County", coverage: "Limited coverage", eta: "60 min" },
      { name: "Greater Metro", coverage: "Premium only", eta: "75 min" },
    ],
  },
  transparentPricing: {
    heading: "Transparent Pricing",
    description: "No hidden fees, no surprises. You'll see the full price before you book.",
    features: ["Upfront pricing before booking", "No hidden service fees", "Free cancellation within 24 hours", "Satisfaction guaranteed on every job"],
    items: [
      { service: "Deep Cleaning (up to 2 beds)", price: "$120" },
      { service: "Deep Cleaning (up to 4 beds)", price: "$180" },
      { service: "Plumbing Visit + Fix", price: "$85" },
      { service: "Electrical Inspection", price: "$95" },
      { service: "Moving (2 hrs, 2 movers)", price: "$150" },
      { service: "Gardening (per hour)", price: "$40" },
      { service: "Handyman (per hour)", price: "$55" },
      { service: "Emergency Call-out", price: "$150" },
    ],
  },
  bookingForm: {
    heading: "Book a Service",
    description: "Schedule your appointment in seconds",
  },
};

export default content;
