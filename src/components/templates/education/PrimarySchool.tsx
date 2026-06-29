import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#38bdf8";
const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Excellence in Education · Pre-K to Grade 5";
  const headline = hero?.headline as string ?? "Where Curiosity Thrives";
  const [h1, ...hRest] = headline.split(" ");
  const h2 = hRest.join(" ");
  const description = hero?.description as string ?? "A vibrant community where young learners discover their potential through engaging academics, creative arts, and meaningful connections.";
  const primaryCta = hero?.primaryCta as string ?? "Take a Tour";
  const secondaryCta = hero?.secondaryCta as string ?? "Learn More";
  const features = (hero?.features as string[]) ?? ["Accredited", "STEM Focus", "Arts Rich"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-sky-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-200/30 via-blue-100/20 to-transparent" />
      <div className="absolute top-24 left-16 w-20 h-20 rounded-full bg-sky-200/30 animate-pulse" />
      <div className="absolute bottom-36 right-24 w-16 h-16 rounded-full bg-blue-200/20 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-sky-700 bg-sky-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-500">{h2}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-sky-500/25" style={{ background: accent }}>
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-sky-600 border border-sky-200 hover:border-sky-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-sky-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">📚</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-blue-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🔬</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-sky-300 via-blue-200 to-cyan-300 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎓</div>
                  <p className="text-sky-800 font-medium text-sm">Bright Minds, Bright Futures</p>
                  <p className="text-sky-600 text-xs mt-1">Inspiring lifelong learners</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AcademicCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const academicCalendar = content?.academicCalendar as Record<string, unknown> | undefined;
  const heading = academicCalendar?.heading as string ?? "2025–2026 at a Glance";
  const months = (academicCalendar?.items as Array<{ name: string; events: string[] }>) ?? [
    { name: "September", events: ["First Day of School", "Back to School Night", "Fall Assessments Begin"] },
    { name: "October", events: ["Parent-Teacher Conferences", "Harvest Festival", "Book Fair Week"] },
    { name: "November", events: ["Science Fair", "Thanksgiving Break", "Progress Reports"] },
    { name: "December", events: ["Winter Concert", "Holiday Break", "Year-End Projects"] },
    { name: "January", events: ["New Semester Begins", "Reading Challenge", "STEM Week"] },
    { name: "February", events: ["100th Day Celebration", "Art Showcase", "Kindness Week"] },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Academic Calendar</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">Full Calendar &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {months.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100">
              <h3 className="text-base font-semibold text-gray-900 mb-3">{m.name}</h3>
              <ul className="space-y-2">
                {m.events.map((e) => (
                  <li key={e} className="flex items-start gap-2 text-xs text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1 shrink-0" />
                    {e}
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

function AfterSchoolPrograms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const afterSchoolPrograms = content?.afterSchoolPrograms as Record<string, unknown> | undefined;
  const heading = afterSchoolPrograms?.heading as string ?? "More to Explore";
  const programs = (afterSchoolPrograms?.items as Array<{ name: string; age: string; desc: string; emoji: string; gradient: string }>) ?? [
    { name: "Coding Club", age: "Grades 2–5", desc: "Learn programming basics through fun interactive games and projects.", emoji: "💻", gradient: "from-sky-100 to-blue-50" },
    { name: "Art Studio", age: "Grades K–5", desc: "Explore painting, drawing, sculpture, and mixed media.", emoji: "🎨", gradient: "from-blue-100 to-cyan-50" },
    { name: "Chess Masters", age: "Grades 1–5", desc: "Develop strategic thinking and problem-solving through chess.", emoji: "♟️", gradient: "from-sky-100 to-cyan-50" },
    { name: "Soccer Stars", age: "Grades K–5", desc: "Build teamwork, coordination, and sportsmanship on the field.", emoji: "⚽", gradient: "from-blue-100 to-sky-50" },
    { name: "Science Explorers", age: "Grades 2–5", desc: "Hand-on experiments and discoveries in our STEM lab.", emoji: "🔬", gradient: "from-cyan-100 to-blue-50" },
    { name: "Drama Club", age: "Grades 1–5", desc: "Creative expression through theater, improv, and storytelling.", emoji: "🎭", gradient: "from-sky-100 to-blue-50" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">After-School Programs</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">View All Programs &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {programs.map((p, i) => (
            <motion.a key={p.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group block">
              <div className={`relative aspect-[3/2] rounded-2xl bg-gradient-to-br ${p.gradient} p-6 flex flex-col justify-end`}>
                <span className="text-4xl mb-2">{p.emoji}</span>
                <h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
                <p className="text-xs text-gray-500">{p.age}</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{p.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsFeed({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const newsFeed = content?.newsFeed as Record<string, unknown> | undefined;
  const heading = newsFeed?.heading as string ?? "Latest Updates";
  const articles = (newsFeed?.items as Array<{ title: string; date: string; tag: string; gradient: string }>) ?? [
    { title: "Bright Minds Named Top Elementary School in the Region", date: "May 15, 2026", tag: "Awards", gradient: "from-sky-200 to-blue-100" },
    { title: "Fifth Graders Showcase Award-Winning Science Projects", date: "April 28, 2026", tag: "STEM", gradient: "from-blue-200 to-cyan-100" },
    { title: "New Outdoor Learning Pavilion Opens This Fall", date: "April 10, 2026", tag: "Campus", gradient: "from-sky-100 to-cyan-200" },
    { title: "Parent-Teacher Conferences: Sign Up Now", date: "March 22, 2026", tag: "Parents", gradient: "from-cyan-100 to-blue-200" },
    { title: "Spring Art Show: Celebrating Student Creativity", date: "March 8, 2026", tag: "Arts", gradient: "from-blue-100 to-sky-200" },
    { title: "Summer Camp Registration Now Open", date: "February 20, 2026", tag: "Programs", gradient: "from-sky-200 to-blue-100" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">News & Events</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">All News &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {articles.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${a.gradient} p-5 flex flex-col justify-between relative overflow-hidden`}>
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-sky-700">{a.tag}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-1">{a.title}</h3>
                  <p className="text-[11px] text-gray-500">{a.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParentPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const parentPortal = content?.parentPortal as Record<string, unknown> | undefined;
  const heading = parentPortal?.heading as string ?? "Stay Connected";
  const description = parentPortal?.description as string ?? "Access grades, attendance, school announcements, and communicate with teachers — all in one place.";
  const features = (parentPortal?.features as Array<{ icon: string; title: string; desc: string }>) ?? [
    { icon: "📊", title: "Grades & Progress", desc: "Real-time access to report cards and assessments." },
    { icon: "📅", title: "Attendance Tracker", desc: "View attendance records and request absences." },
    { icon: "💬", title: "Teacher Messaging", desc: "Direct communication with your child's teachers." },
  ];
  const cta = parentPortal?.cta as string ?? "Log In to Portal";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Parent Portal</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{description}</p>
            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div key={f.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100">
                  <span className="text-xl">{f.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-xs text-gray-500">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-sky-500/25" style={{ background: accent }}>
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">👨‍👩‍👧‍👦</span>
                <p className="text-sky-800 font-semibold">Your Child's Journey</p>
                <p className="text-sky-600 text-sm mt-1">Stay informed every step of the way</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function PrimarySchool({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Academics", href: "#" },
            { label: "Programs", href: "#" },
            { label: "News", href: "#" },
            { label: "Parents", href: "#" },
          ],
          cta: { label: "Enroll Now", href: "#" },
        },
        newsletter: {
          title: "Bright Minds Weekly",
          subtitle: "School news, event reminders, and learning tips delivered every Monday.",
          placeholder: "Your email",
        },
        footer: {
          description: "A vibrant community where curiosity thrives and every child shines.",
          groups: [
            { title: "Academics", links: ["Curriculum", "STEM Program", "Arts", "Library"] },
            { title: "Community", links: ["After-School", "Events", "Volunteer", "PTA"] },
            { title: "Info", links: ["Admissions", "Calendar", "Staff Directory", "Contact"] },
          ],
          socials: ["Facebook", "Instagram", "Twitter", "YouTube"],
          copyright: "© 2026 Bright Minds Academy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <AcademicCalendar category={category.slug} variantId={variant.id} />
      <AfterSchoolPrograms category={category.slug} variantId={variant.id} />
      <NewsFeed category={category.slug} variantId={variant.id} />
      <ParentPortal category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "primary", PrimarySchool);
