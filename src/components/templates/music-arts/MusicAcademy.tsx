import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Est. 1985";
  const headlineFirst = hero?.headlineFirst as string ?? "Where Passion";
  const headlineAccent = hero?.headlineAccent as string ?? "Meets Precision";
  const description = hero?.description as string ?? "World-class music education for all ages and skill levels. From classical to contemporary, discover your voice.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "Meet Faculty";
  const features = hero?.features as string[] ?? ["200+ Students", "30+ Faculty", "5 Ensembles"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/80 text-purple-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-purple-400">{headlineAccent}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-purple-500 hover:bg-purple-600 transition-all shadow-lg shadow-purple-500/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-purple-500 border border-purple-200 hover:border-purple-300 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string, i: number) => (
                <span key={i} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-purple-200 via-pink-100 to-purple-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <p className="text-purple-700 font-semibold text-sm">Master Your Craft</p>
                  <p className="text-purple-500 text-xs mt-1">Expert instruction awaits</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-purple-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-500">4.9</div>
                  <div className="text-[10px] text-purple-300">★★★★★</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InstrumentPrograms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.instrumentPrograms as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Instrument Programs";
  const subtitle = section?.subtitle as string ?? "Comprehensive training across every instrument family";
  const programs = section?.programs as Array<{ name: string; desc: string }> ?? [
    { name: "Piano & Keyboard", desc: "Classical, jazz & contemporary piano for all levels" },
    { name: "Strings", desc: "Violin, viola, cello & double bass instruction" },
    { name: "Voice & Choir", desc: "Vocal techniques, performance & choral ensembles" },
    { name: "Woodwinds & Brass", desc: "Flute, clarinet, saxophone, trumpet & more" },
    { name: "Percussion", desc: "Drums, marimba, timpani & orchestral percussion" },
    { name: "Theory & Composition", desc: "Music theory, harmony & songwriting" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2 block">Programs</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {programs.map((p: { name: string; desc: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:border-purple-200 transition-colors">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.desc}</p>
              <a href="#" className="mt-3 inline-block text-xs font-medium text-purple-500 hover:text-purple-600">Learn More →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FacultyProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.facultyProfiles as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Distinguished Faculty";
  const subtitle = section?.subtitle as string ?? "Learn from world-class musicians and educators";
  const faculty = section?.faculty as Array<{ name: string; role: string; bio: string }> ?? [
    { name: "Dr. Elena Vasquez", role: "Piano Department Chair", bio: "Juilliard graduate with 20+ years of concert performance experience" },
    { name: "Marcus Chen", role: "Strings Program Director", bio: "Former principal violist of the Berlin Philharmonic" },
    { name: "Sarah Mitchell", role: "Voice & Choir Director", bio: "Metropolitan Opera soprano with a passion for teaching" },
    { name: "Prof. James Okafor", role: "Percussion & Theory", bio: "Award-winning composer and master percussionist" },
    { name: "Lena Park", role: "Woodwinds Instructor", bio: "Principal flutist and educator with 15 years of studio teaching" },
    { name: "Dr. Robert Kim", role: "Music Theory Chair", bio: "PhD in Musicology from Oxford, published author" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2 block">Faculty</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {faculty.map((f: { name: string; role: string; bio: string }, i: number) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-purple-100 shadow-sm text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-400">{f.name.split(" ").map((n) => n[0]).join("")}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{f.name}</h3>
              <p className="text-xs text-purple-500 font-medium mb-2">{f.role}</p>
              <p className="text-sm text-gray-500">{f.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecitalCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.recitalCalendar as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Upcoming Recitals";
  const subtitle = section?.subtitle as string ?? "Mark your calendar for our season performances";
  const cta = section?.cta as string ?? "Full Schedule →";
  const recitals = section?.recitals as Array<{ date: string; title: string; time: string; venue: string }> ?? [
    { date: "Jul 12", title: "Summer Strings Showcase", time: "7:00 PM", venue: "Concert Hall" },
    { date: "Jul 19", title: "Piano Department Recital", time: "6:30 PM", venue: "Recital Room A" },
    { date: "Jul 26", title: "Choral Evening: Voices United", time: "8:00 PM", venue: "Main Auditorium" },
    { date: "Aug 2", title: "Jazz & Contemporary Night", time: "7:30 PM", venue: "Black Box Theatre" },
    { date: "Aug 9", title: "Youth Ensemble Performance", time: "5:00 PM", venue: "Concert Hall" },
    { date: "Aug 16", title: "Faculty Gala Concert", time: "8:00 PM", venue: "Main Auditorium" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2 block">Calendar</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-purple-500 hover:text-purple-600 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recitals.map((r: { date: string; title: string; time: string; venue: string }, i: number) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="flex gap-4 p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:border-purple-200 transition-colors">
              <div className="w-16 h-16 rounded-xl bg-purple-100 flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-purple-600 uppercase">{r.date.split(" ")[0]}</span>
                <span className="text-lg font-bold text-purple-700 leading-none">{r.date.split(" ")[1]}</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">{r.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{r.time} — {r.venue}</p>
                <a href="#" className="mt-2 inline-block text-xs font-medium text-purple-500 hover:text-purple-600">Get Tickets →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticeFacilities({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.practiceFacilities as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "World-Class Facilities";
  const subtitle = section?.subtitle as string ?? "Designed to inspire excellence in every note";
  const facilities = section?.facilities as Array<{ name: string; desc: string }> ?? [
    { name: "Practice Rooms", desc: "Soundproof individual rooms with Steinway pianos" },
    { name: "Concert Hall", desc: "300-seat venue with acoustics designed by Arup" },
    { name: "Recording Studio", desc: "Professional-grade recording and production suite" },
    { name: "Library & Archives", desc: "Extensive sheet music & reference collection" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2 block">Facilities</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilities.map((f: { name: string; desc: string }, i: number) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-purple-100 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{f.name}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MusicAcademy({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Programs", href: "#" },
            { label: "Faculty", href: "#" },
            { label: "Recitals", href: "#" },
            { label: "Facilities", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Book a Tour", href: "#" },
        },
        newsletter: {
          title: "Stay in Tune",
          subtitle: "Get concert updates, faculty tips, and exclusive offers delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Where passion meets precision — since 1985.",
          groups: [
            { title: "Programs", links: ["Piano", "Strings", "Voice", "Woodwinds", "Percussion"] },
            { title: "Resources", links: ["Calendar", "Faculty", "Facilities", "Tuition"] },
            { title: "Contact", links: ["(555) 123-4567", "hello@musicacademy.com", "123 Melody Lane", "Mon–Sat 8am–8pm"] },
          ],
          socials: ["Instagram", "YouTube", "Spotify"],
          copyright: "© 2026 MusicAcademy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <InstrumentPrograms category={category.slug} variantId={variant.id} />
      <FacultyProfiles category={category.slug} variantId={variant.id} />
      <RecitalCalendar category={category.slug} variantId={variant.id} />
      <PracticeFacilities category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("music-arts", "music-academy", MusicAcademy);
