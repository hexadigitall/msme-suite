import type { TemplateContent } from "../types";

const content: TemplateContent = {
  hero: {
    badge: "2026 Season Now Playing",
    headlineFirst: "Where Stories",
    headlineSecond: "Come Alive",
    description: "A premier performing arts venue presenting theater, dance, music, and groundbreaking productions.",
    primaryCta: "View Season",
    secondaryCta: "Plan Your Visit",
    features: ["6 Shows/Season", "450-Seat House", "Since 1998"],
  },
  seasonSchedule: {
    heading: "Main Stage Schedule",
    subtitle: "Six extraordinary productions across the season",
    cta: "Subscribe →",
    shows: [
      { title: "The Glass Menagerie", dates: "Jul 10–Aug 2", type: "Drama", desc: "Tennessee Williams' timeless classic brought to intimate new life" },
      { title: "Swing! A Musical Revue", dates: "Aug 14–Sep 6", type: "Musical", desc: "High-energy celebration of the swing era with live big band" },
      { title: "Macbeth", dates: "Sep 18–Oct 11", type: "Theatre", desc: "Shakespeare's tragedy reimagined in a modern dystopian setting" },
      { title: "Velocity Dance", dates: "Oct 22–Nov 8", type: "Dance", desc: "Contemporary dance company presenting boundary-pushing works" },
      { title: "A Christmas Carol", dates: "Nov 27–Dec 28", type: "Holiday", desc: "Annual tradition — our celebrated production returns" },
      { title: "New Voices Festival", dates: "Jan 15–Feb 1", type: "Showcase", desc: "Original one-act plays by emerging playwrights" },
    ],
  },
  auditionPortal: {
    heading: "Join Our Cast & Crew",
    description: "We hold open auditions for every production. Whether you are an actor, singer, dancer, or technician, there is a place for you on our stage.",
    cta: "Sign Up for Auditions",
    infoItems: [
      { title: "Audition Dates", desc: "Jun 15–30 for Fall Season" },
      { title: "What to Prepare", desc: "Two contrasting monologues or 16–32 bars" },
    ],
    opportunitiesTitle: "Upcoming Audition Opportunities",
    opportunities: [
      { role: "The Glass Menagerie", slots: "3 roles open", deadline: "Jun 20" },
      { role: "Swing! Musical", slots: "8 singer-dancers", deadline: "Jul 1" },
      { role: "Macbeth", slots: "5 roles + understudies", deadline: "Jul 15" },
    ],
  },
  productionGallery: {
    heading: "Past Productions",
    subtitle: "A look back at recent shows that defined our stage",
    productions: [
      { name: "Les Misérables (2025)", desc: "Our largest production ever with a cast of 42" },
      { name: "The Nutcracker (2025)", desc: "Annual holiday tradition with live orchestra" },
      { name: "Rent (2024)", desc: "Electric revival of the beloved musical" },
      { name: "Hamlet (2024)", desc: "A bold, minimalist interpretation" },
      { name: "Chicago (2024)", desc: "Jazz-fueled razzle-dazzle production" },
      { name: "The Crucible (2023)", desc: "A hauntingly timely production" },
    ],
  },
  boxOffice: {
    heading: "Ticket Pricing",
    subtitle: "Great seats at every price point",
    note: "Student & senior discounts available at the box office. All sales final.",
    tiers: [
      { name: "Preview Night", price: "$25", desc: "Thursday performances — full experience at a great value" },
      { name: "Standard", price: "$45", desc: "Friday & Saturday evening performances" },
      { name: "Matinee", price: "$35", desc: "Saturday & Sunday afternoon performances" },
      { name: "Season Pass", price: "$199", desc: "All 6 shows at a 25% discount — best value" },
    ],
  },
};

export default content;
