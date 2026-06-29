import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Unlock the world through language";
  const headline = hero?.headline as string ?? "Speak a New";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Language Confidently.";
  const description = hero?.description as string ?? "Structured courses from beginner to fluency with certified instructors, placement testing, and cultural immersion experiences.";
  const primaryCta = hero?.primaryCta as string ?? "Take Placement Test";
  const secondaryCta = hero?.secondaryCta as string ?? "View Courses";
  const features = hero?.features as string[] ?? ["12 Languages", "200+ Instructors", "CEFR Accredited"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-cyan-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-cyan-600">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-cyan-700 bg-cyan-50 hover:bg-cyan-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-100 via-blue-50 to-cyan-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-cyan-200 via-blue-100 to-cyan-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 5h12M9 3v2m0 4v2m0 4v2m5-10l3 3m0 0l-3 3m3-3H3" />
                    </svg>
                  </div>
                  <p className="text-cyan-800 font-semibold text-sm">CEFR-Aligned</p>
                  <p className="text-cyan-600 text-xs mt-1">A1 to C2 proficiency</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-cyan-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-600">12</div>
                  <div className="text-[10px] text-cyan-400">Languages</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const gradients = ["from-cyan-100 to-blue-50", "from-blue-100 to-cyan-50", "from-cyan-50 to-blue-100", "from-blue-50 to-cyan-100", "from-cyan-100 to-blue-100", "from-blue-100 to-cyan-100"];

function CourseLevels({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.courseLevels as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "From Beginner to Fluent";
  const description = section?.description as string ?? "CEFR-aligned levels with clear progression milestones";
  const items = section?.items as Array<{ name: string; desc: string; topics: string[]; duration: string }> ?? [
    { name: "Beginner (A1)", desc: "Basic greetings, introductions, and everyday expressions for complete beginners.", topics: ["Alphabet & sounds", "Basic greetings", "Numbers & colors", "Simple questions"], duration: "8 weeks" },
    { name: "Elementary (A2)", desc: "Build vocabulary and grammar for common situations like shopping, travel, and dining.", topics: ["Daily routines", "Shopping & dining", "Describing people", "Past tense basics"], duration: "8 weeks" },
    { name: "Intermediate (B1)", desc: "Handle conversations on familiar topics, express opinions, and navigate travel situations.", topics: ["Opinions & debate", "Future plans", "Narratives", "Cultural topics"], duration: "10 weeks" },
    { name: "Upper Intermediate (B2)", desc: "Fluently discuss abstract topics, understand native speakers, and write detailed texts.", topics: ["Abstract concepts", "Idiomatic language", "Formal writing", "Media analysis"], duration: "10 weeks" },
    { name: "Advanced (C1)", desc: "Express yourself spontaneously and fluently in academic and professional settings.", topics: ["Academic discourse", "Professional language", "Nuanced expression", "Persuasive writing"], duration: "12 weeks" },
    { name: "Mastery (C2)", desc: "Near-native fluency with sophisticated vocabulary, cultural references, and stylistic range.", topics: ["Literary analysis", "Specialized vocab", "Stylistic nuance", "Cultural fluency"], duration: "12 weeks" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Course Levels</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((l, i) => (
            <motion.div key={l.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-cyan-700/30">{l.duration}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-full">{l.duration}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{l.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{l.desc}</p>
              <ul className="space-y-1.5">
                {l.topics.map((t: string) => (
                  <li key={t} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificationPrep({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.certificationPrep as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Exam Prep Programs";
  const description = section?.description as string ?? "Achieve international language certification with confidence";
  const items = section?.items as Array<{ name: string; language: string; org: string; desc: string; levels: string }> ?? [
    { name: "DELE", language: "Spanish", org: "Instituto Cervantes", desc: "Official Spanish proficiency certification recognized worldwide.", levels: "A1\u2013C2" },
    { name: "DELF/DALF", language: "French", org: "French Ministry of Education", desc: "Internationally recognized French language diplomas.", levels: "A1\u2013C2" },
    { name: "Goethe-Zertifikat", language: "German", org: "Goethe-Institut", desc: "Official German language certification for all proficiency levels.", levels: "A1\u2013C2" },
    { name: "HSK", language: "Mandarin", org: "Hanban", desc: "Standard Chinese proficiency test for non-native speakers.", levels: "1\u20136" },
    { name: "JLPT", language: "Japanese", org: "Japan Foundation", desc: "Japanese-Language Proficiency Test for academic and work purposes.", levels: "N5\u2013N1" },
    { name: "IELTS/TOEFL", language: "English", org: "ETS / Cambridge", desc: "English proficiency certification for study abroad and immigration.", levels: "0\u20139 / 120" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Certification</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-cyan-700/30">{c.levels}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-full">{c.language}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-gray-400 mb-1">{c.org}</p>
              <p className="text-xs text-gray-500">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlacementInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.placementInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Find Your Level";
  const description = section?.description as string ?? "Our adaptive placement test evaluates reading, writing, listening, and speaking skills to place you in the perfect level. No more wasting time in classes that are too easy or too hard.";
  const features = section?.features as string[] ?? ["25-minute adaptive assessment", "Four skill areas evaluated", "CEFR-aligned results", "Personalized study recommendations"];
  const cta = section?.cta as string ?? "Take Free Placement Test";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Placement</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            <div className="space-y-4">
              {features.map((item: string) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-cyan-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-600/25">{cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-cyan-50 to-blue-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Adaptive Testing</p>
                <p className="text-gray-400 text-sm mt-1">Accurate placement in 25 minutes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CulturalEvents({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.culturalEvents as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Cultural Events Calendar";
  const description = section?.description as string ?? "Immerse yourself in language through culture and community";
  const items = section?.items as Array<{ title: string; date: string; time: string; desc: string; type: string }> ?? [
    { title: "Spanish Film Night", date: "Jul 14", time: "6pm\u20139pm", desc: "Screening of award-winning Spanish films with discussion in Spanish.", type: "Film" },
    { title: "French Conversation Circle", date: "Jul 19", time: "5pm\u20136:30pm", desc: "Guided conversation practice for intermediate French learners.", type: "Conversation" },
    { title: "German Culture Fair", date: "Jul 26", time: "11am\u20134pm", desc: "Food, music, and traditions from German-speaking countries.", type: "Cultural" },
    { title: "Mandarin Calligraphy Workshop", date: "Aug 2", time: "2pm\u20134pm", desc: "Learn the art of Chinese calligraphy with a master calligrapher.", type: "Workshop" },
    { title: "Japanese Tea Ceremony", date: "Aug 9", time: "1pm\u20133pm", desc: "Experience the traditional Japanese tea ceremony and its cultural significance.", type: "Cultural" },
    { title: "Polyglot Gathering", date: "Aug 16", time: "3pm\u20137pm", desc: "Meet fellow language enthusiasts and practice multiple languages.", type: "Social" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Events</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">Calendar &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((e, i) => (
            <motion.div key={e.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900">{e.title}</h3>
                <span className="text-[11px] font-medium text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-full">{e.date}</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{e.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{e.time}</span>
                  <span className="text-[11px] font-medium text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-full">{e.type}</span>
                </div>
                <a href="#" className="text-xs font-medium text-cyan-600 hover:text-cyan-700">RSVP &rarr;</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LanguageAcademy({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Courses", href: "#" },
            { label: "Certification", href: "#" },
            { label: "Placement", href: "#" },
            { label: "Events", href: "#" },
          ],
          cta: { label: "Start Learning", href: "#" },
        },
        newsletter: {
          title: "Keep Learning",
          subtitle: "Weekly language tips, cultural insights, and course updates in your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Opening doors through language education since 2012.",
          groups: [
            { title: "Languages", links: ["Spanish", "French", "German", "Mandarin"] },
            { title: "Programs", links: ["Courses", "Certification", "Placement", "Events"] },
            { title: "Connect", links: ["Instagram", "YouTube", "Facebook", "LinkedIn"] },
          ],
          socials: ["Instagram", "YouTube", "Facebook"],
          copyright: "\u00a9 2026 LinguaAcademy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CourseLevels category={category.slug} variantId={variant.id} />
      <CertificationPrep category={category.slug} variantId={variant.id} />
      <PlacementInfo category={category.slug} variantId={variant.id} />
      <CulturalEvents category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("language", "language-academy", LanguageAcademy);
