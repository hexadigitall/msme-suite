import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "Create Together",
    headlineFirst: "Make Art,",
    headlineSecond: "Make Friends",
    description: "A welcoming community art studio offering workshops for all skill levels. Come create, learn, and connect.",
    primaryCta: "Browse Workshops",
    secondaryCta: "Visit Our Shop",
    features: ["30+ Workshops", "1,200+ Members", "All Ages"],
  },
  workshopCatalog: {
    heading: "Our Workshop Catalog",
    subtitle: "Something for every age, skill, and interest",
    cta: "Full Schedule →",
    workshops: [
      { name: "Watercolor Basics", level: "Beginner", duration: "2 hours", price: "$35", desc: "Learn fundamental techniques in a relaxed, supportive setting" },
      { name: "Pottery Wheel", level: "All Levels", duration: "2.5 hours", price: "$45", desc: "Throw your own ceramic pieces on the wheel" },
      { name: "Acrylic Painting", level: "Beginner+", duration: "3 hours", price: "$40", desc: "Explore color mixing and expressive brushwork" },
      { name: "Sketch & Sip", level: "Social", duration: "2 hours", price: "$30", desc: "Casual drawing session with refreshments included" },
      { name: "Block Printing", level: "Intermediate", duration: "3 hours", price: "$50", desc: "Design and carve your own stamp patterns" },
      { name: "Kids Art Club", level: "Ages 6-12", duration: "1.5 hours", price: "$25", desc: "Fun weekly art projects for young creators" },
    ],
  },
  studentGallery: {
    heading: "Artwork by Our Community",
    subtitle: "Every artist started as a beginner — here is what our members create",
    items: [
      { title: "Morning Light", artist: "Alice M.", medium: "Watercolor" },
      { title: "Urban Garden", artist: "Carlos R.", medium: "Acrylic" },
      { title: "Dreamscape", artist: "Priya K.", medium: "Mixed Media" },
      { title: "Tranquil", artist: "Sam T.", medium: "Oil Pastel" },
      { title: "Rhythm & Flow", artist: "Jordan W.", medium: "Ink" },
      { title: "Bloom", artist: "Emma L.", medium: "Collage" },
    ],
  },
  supplyShop: {
    heading: "Art Supply Shop",
    subtitle: "Quality materials at community-friendly prices",
    cta: "Visit Shop →",
    items: [
      { name: "Watercolor Set", price: "$24", desc: "12 vibrant colors, professional grade" },
      { name: "Sketchbook Pack", price: "$18", desc: "3-pack of A5 spiral-bound sketchbooks" },
      { name: "Clay Starter Kit", price: "$32", desc: "5 lbs air-dry clay with tool set" },
      { name: "Brush Collection", price: "$28", desc: "10-piece brush set for all techniques" },
      { name: "Canvas Panels", price: "$22", desc: "5-pack of 12x16 primed canvases" },
      { name: "Printmaking Kit", price: "$45", desc: "Carving tools, ink, and brayer included" },
    ],
  },
  communityEvents: {
    heading: "Community Events",
    subtitle: "Connect with fellow creators at our gatherings",
    events: [
      { date: "Jul 10", title: "Community Paint-Out", location: "Riverside Park", desc: "Plein air painting meetup — all supplies provided" },
      { date: "Jul 24", title: "Artist Talk & Demo", location: "Main Studio", desc: "Featured artist discusses their creative process" },
      { date: "Aug 7", title: "Open Studio Night", location: "All Studios", desc: "Free community evening — try any medium" },
      { date: "Aug 21", title: "Member Showcase", location: "Gallery Room", desc: "Exhibition and celebration of member artwork" },
      { date: "Sep 4", title: "Kids Art Fair", location: "Community Hall", desc: "Young artists exhibit and sell their work" },
      { date: "Sep 18", title: "Pumpkin Carving Fest", location: "Courtyard", desc: "Annual fall tradition — fun for all ages" },
    ],
  },
};

export default content;
