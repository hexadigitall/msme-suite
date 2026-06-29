import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const {
    badge,
    headlineFirst,
    headlineSecond,
    description,
    primaryCta,
    secondaryCta,
    features,
  } = (content?.hero as {
    badge: string;
    headlineFirst: string;
    headlineSecond: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    features: string[];
  }) ?? {
    badge: "Your study destination",
    headlineFirst: "Find Your Focus.",
    headlineSecond: "Study Better.",
    description: "Modern study spaces, expert tutors, and a curated resource library — everything you need to ace your exams.",
    primaryCta: "Browse Spaces",
    secondaryCta: "Find a Tutor",
    features: ["200+ Spaces", "500+ Tutors", "10K+ Resources"],
  };
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-blue-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-blue-600">{headlineSecond}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-100 via-indigo-50 to-blue-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-blue-200 via-indigo-100 to-blue-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-blue-800 font-semibold text-sm">Premium Study Spaces</p>
                  <p className="text-blue-600 text-xs mt-1">Quiet, focused, productive</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-blue-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">200+</div>
                  <div className="text-[10px] text-blue-400">Locations</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const spaces = [
  { name: "Quiet Study Room", capacity: 1, desc: "Individual pods with desk, lamp, and power outlets", amenities: ["WiFi", "Desk", "Power"], available: true, gradient: "from-blue-100 to-indigo-50" },
  { name: "Group Study Suite", capacity: 6, desc: "Collaborative space with whiteboard and large table", amenities: ["Whiteboard", "Screen", "WiFi"], available: true, gradient: "from-indigo-100 to-blue-50" },
  { name: "Library Reading Hall", capacity: 40, desc: "Silent study hall with natural lighting", amenities: ["Silent", "Natural Light", "WiFi"], available: false, gradient: "from-blue-50 to-indigo-100" },
  { name: "Private Tutoring Room", capacity: 2, desc: "Soundproof room designed for one-on-one sessions", amenities: ["Soundproof", "Desk", "Charger"], available: true, gradient: "from-indigo-50 to-blue-100" },
  { name: "Creative Studio", capacity: 8, desc: "Flexible space for group projects and presentations", amenities: ["Projector", "Flexible", "WiFi"], available: true, gradient: "from-blue-100 to-indigo-100" },
  { name: "Podcast & Recording", capacity: 3, desc: "Acoustic-treated room for recording study content", amenities: ["Acoustic", "Mic", "Software"], available: true, gradient: "from-indigo-100 to-blue-100" },
];

function StudySpaces({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.studySpaces as {
    heading: string;
    subtitle: string;
    cta: string;
    spaces: { name: string; capacity: number; desc: string; amenities: string[]; available: boolean }[];
  }) ?? {
    heading: "Where You Study Matters",
    subtitle: "Find the perfect environment for your study session",
    cta: "View All →",
    spaces: spaces,
  };
  const items = section.spaces.map((s) => {
    const match = spaces.find((d) => d.name === s.name);
    return { ...s, gradient: match?.gradient ?? "from-blue-100 to-indigo-50" };
  });
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-blue-500 font-semibold mb-2 block">Spaces</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${s.gradient} mb-4 flex flex-col items-center justify-center`}>
                <span className="text-2xl font-bold text-blue-700/30">{s.capacity}</span>
                <span className="text-xs text-blue-500/60">{s.capacity === 1 ? "person" : "people"}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[11px] font-medium ${s.available ? "text-green-600 bg-green-50" : "text-gray-400 bg-gray-50"} px-2 py-0.5 rounded-full`}>{s.available ? "Available" : "Booked"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{s.desc}</p>
              <div className="flex items-center gap-2 flex-wrap">
                {s.amenities.map((a) => (
                  <span key={a} className="text-[10px] text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">{a}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const tutors = [
  { name: "Dr. Sarah Chen", subject: "Mathematics", rating: 4.9, sessions: 1240, desc: "PhD in Applied Math. SAT/ACT/GRE specialist.", gradient: "from-blue-500 to-indigo-600" },
  { name: "Michael Rivera", subject: "Physics", rating: 4.8, sessions: 980, desc: "Former NASA researcher. AP & IB Physics expert.", gradient: "from-indigo-500 to-blue-600" },
  { name: "Priya Patel", subject: "Chemistry", rating: 4.9, sessions: 1560, desc: "MCAT & AP Chemistry. Interactive lab sessions.", gradient: "from-blue-400 to-indigo-500" },
  { name: "James Wilson", subject: "English", rating: 4.7, sessions: 870, desc: "Published author. Essay writing & literature.", gradient: "from-indigo-400 to-blue-500" },
  { name: "Emily Nakamura", subject: "History", rating: 4.8, sessions: 720, desc: "PhD in History. AP World & US History expert.", gradient: "from-blue-500 to-indigo-400" },
  { name: "David Kim", subject: "Computer Science", rating: 4.9, sessions: 2100, desc: "Software engineer. Python, Java, and algorithms.", gradient: "from-indigo-500 to-blue-400" },
];

function TutorScheduling({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.tutorScheduling as {
    heading: string;
    subtitle: string;
    cta: string;
    tutors: { name: string; subject: string; rating: number; sessions: number; desc: string }[];
  }) ?? {
    heading: "Expert Tutors, Available Now",
    subtitle: "Book one-on-one sessions with verified subject experts",
    cta: "View All →",
    tutors: tutors,
  };
  const items = section.tutors.map((t) => {
    const match = tutors.find((d) => d.name === t.name);
    return { ...t, gradient: match?.gradient ?? "from-blue-500 to-indigo-600" };
  });
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-blue-500 font-semibold mb-2 block">Tutors</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-sm font-bold text-white`}>{t.name.split(" ")[1]![0]}</div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{t.name}</h3>
                  <span className="text-xs text-blue-600">{t.subject}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-3">{t.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-semibold text-gray-900">{t.rating}</span>
                  <span className="text-xs text-gray-400">★ ({t.sessions})</span>
                </div>
                <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-700">Book →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const resources = [
  { title: "Study Guide Library", type: "PDF", count: 240, desc: "Comprehensive study guides for all major subjects", gradient: "from-blue-100 to-indigo-50" },
  { title: "Flashcard Decks", type: "Interactive", count: 560, desc: "Pre-made flashcards for quick revision", gradient: "from-indigo-100 to-blue-50" },
  { title: "Video Tutorials", type: "Video", count: 180, desc: "Bite-sized lessons from top educators", gradient: "from-blue-50 to-indigo-100" },
  { title: "Practice Worksheets", type: "PDF", count: 420, desc: "Printable worksheets with answer keys", gradient: "from-indigo-50 to-blue-100" },
  { title: "Mind Map Templates", type: "Template", count: 85, desc: "Visual learning aids for complex topics", gradient: "from-blue-100 to-indigo-100" },
  { title: "Past Exam Papers", type: "Archive", count: 320, desc: "Real exam papers with marking schemes", gradient: "from-indigo-100 to-blue-100" },
];

function ResourceLibrary({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.resourceLibrary as {
    heading: string;
    subtitle: string;
    cta: string;
    resources: { title: string; type: string; count: number; desc: string }[];
  }) ?? {
    heading: "Curated Resource Library",
    subtitle: "Thousands of study materials at your fingertips",
    cta: "Browse All →",
    resources: resources,
  };
  const items = section.resources.map((r) => {
    const match = resources.find((d) => d.title === r.title);
    return { ...r, gradient: match?.gradient ?? "from-blue-100 to-indigo-50" };
  });
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-blue-500 font-semibold mb-2 block">Resources</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${r.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-blue-700/30">{r.type}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{r.type}</span>
                <span className="text-[11px] text-gray-400">{r.count} items</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{r.title}</h3>
              <p className="text-xs text-gray-500">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const workshops = [
  { title: "SAT Math Bootcamp", date: "Jul 15", time: "10am–1pm", spots: 28, max: 40, desc: "Intensive session covering algebra, geometry, and data analysis" },
  { title: "Essay Writing Workshop", date: "Jul 18", time: "2pm–5pm", spots: 15, max: 25, desc: "Structure, argumentation, and style for top-scoring essays" },
  { title: "Study Skills Masterclass", date: "Jul 22", time: "10am–12pm", spots: 35, max: 50, desc: "Proven techniques for memory, focus, and time management" },
  { title: "AP Biology Review", date: "Jul 25", time: "1pm–4pm", spots: 20, max: 30, desc: "Comprehensive review of molecular biology and genetics" },
  { title: "MCAT Strategy Session", date: "Jul 29", time: "10am–2pm", spots: 12, max: 20, desc: "Test-taking strategies for each MCAT section" },
  { title: "Language Study Circle", date: "Aug 1", time: "3pm–5pm", spots: 22, max: 30, desc: "Guided conversation practice in Spanish and French" },
];

function WorkshopCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.workshopCalendar as {
    heading: string;
    subtitle: string;
    cta: string;
    workshops: { title: string; date: string; time: string; spots: number; max: number; desc: string }[];
  }) ?? {
    heading: "Upcoming Workshops",
    subtitle: "Interactive sessions led by expert instructors",
    cta: "Calendar →",
    workshops: workshops,
  };
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-blue-500 font-semibold mb-2 block">Workshops</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {section.workshops.map((w, i) => (
            <motion.div key={w.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-100 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900">{w.title}</h3>
                <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{w.date}</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{w.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{w.time}</span>
                  <span>{w.spots}/{w.max} spots</span>
                </div>
                <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-700">Register →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StudyHub({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Spaces", href: "#" },
            { label: "Tutors", href: "#" },
            { label: "Resources", href: "#" },
            { label: "Workshops", href: "#" },
          ],
          cta: { label: "Find a Space", href: "#" },
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get weekly study tips, workshop reminders, and new resource alerts.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Your ultimate study destination since 2018.",
          groups: [
            { title: "Find", links: ["Study Spaces", "Tutors", "Resources", "Workshops"] },
            { title: "Support", links: ["Help Center", "Safety", "Community", "FAQs"] },
            { title: "Connect", links: ["Instagram", "Twitter", "LinkedIn", "TikTok"] },
          ],
          socials: ["Instagram", "Twitter", "TikTok"],
          copyright: "© 2026 StudyHub. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <StudySpaces category={category.slug} variantId={variant.id} />
      <TutorScheduling category={category.slug} variantId={variant.id} />
      <ResourceLibrary category={category.slug} variantId={variant.id} />
      <WorkshopCalendar category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("exam-prep", "study-hub", StudyHub);
