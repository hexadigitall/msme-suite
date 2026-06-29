import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#6366f1";
const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Grades 6–12 · College Preparatory";
  const headline = hero?.headline as string ?? "Prepare for Tomorrow";
  const [h1, ...hRest] = headline.split(" ");
  const h2 = hRest.join(" ");
  const description = hero?.description as string ?? "A challenging, supportive environment where students build the skills, confidence, and character to succeed in college and beyond.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule a Visit";
  const secondaryCta = hero?.secondaryCta as string ?? "View Courses";
  const features = (hero?.features as string[]) ?? ["99% Graduation", "AP Program", "College Prep"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-indigo-50 via-violet-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-200/30 via-violet-100/20 to-transparent" />
      <div className="absolute top-20 right-16 w-20 h-20 rounded-full bg-indigo-200/30 animate-pulse" />
      <div className="absolute bottom-32 left-20 w-16 h-16 rounded-full bg-violet-200/20 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-indigo-700 bg-indigo-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-violet-600">{h2}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25" style={{ background: accent }}>
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-indigo-600 border border-indigo-200 hover:border-indigo-300 transition-all">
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
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-indigo-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">🏆</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-violet-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-violet-50 to-purple-100 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-indigo-200 via-violet-100 to-purple-200 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-indigo-300 via-violet-200 to-purple-300 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎓</div>
                  <p className="text-indigo-800 font-medium text-sm">Achieve Your Potential</p>
                  <p className="text-indigo-600 text-xs mt-1">Excellence in academics, leadership, and service</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CourseCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const courseCatalog = content?.courseCatalog as Record<string, unknown> | undefined;
  const heading = courseCatalog?.heading as string ?? "Explore Our Curriculum";
  const subjects = (courseCatalog?.items as Array<{ name: string; courses: string; emoji: string; gradient: string }>) ?? [
    { name: "Mathematics", courses: "Algebra I & II, Geometry, Calculus, Statistics", emoji: "📐", gradient: "from-indigo-100 to-violet-50" },
    { name: "Science", courses: "Biology, Chemistry, Physics, Environmental Sci", emoji: "🔬", gradient: "from-violet-100 to-purple-50" },
    { name: "English", courses: "Literature, Composition, Creative Writing, Debate", emoji: "📖", gradient: "from-indigo-100 to-purple-50" },
    { name: "History & Social Studies", courses: "World History, US History, Government, Economics", emoji: "🌍", gradient: "from-violet-100 to-indigo-50" },
    { name: "World Languages", courses: "Spanish, French, Mandarin, Latin", emoji: "🌐", gradient: "from-indigo-100 to-violet-50" },
    { name: "Visual & Performing Arts", courses: "Studio Art, Music, Theater, Film Studies", emoji: "🎭", gradient: "from-violet-100 to-purple-50" },
    { name: "Technology", courses: "Computer Science, Robotics, Web Design, AI", emoji: "💻", gradient: "from-indigo-100 to-violet-50" },
    { name: "Physical Education", courses: "Fitness, Sports Medicine, Team Sports, Yoga", emoji: "⚽", gradient: "from-violet-100 to-indigo-50" },
    { name: "Electives", courses: "Journalism, Psychology, Photography, Engineering", emoji: "✨", gradient: "from-indigo-100 to-purple-50" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Course Catalog</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">Full Catalog &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {subjects.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`group cursor-pointer p-5 rounded-2xl bg-gradient-to-br ${s.gradient} border border-indigo-50`}>
              <span className="text-3xl mb-3 block">{s.emoji}</span>
              <h3 className="text-base font-semibold text-gray-900">{s.name}</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{s.courses}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExamResults({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const examResults = content?.examResults as Record<string, unknown> | undefined;
  const heading = examResults?.heading as string ?? "Proven Academic Excellence";
  const description = examResults?.description as string ?? "Our students consistently outperform district and national averages. Access individual results, school-wide reports, and historical data through the exam portal.";
  const stats = (examResults?.stats as Array<{ label: string; value: string; icon: string }>) ?? [
    { label: "College Acceptance", value: "94%", icon: "🎓" },
    { label: "AP Pass Rate", value: "87%", icon: "📊" },
    { label: "National Merit", value: "32", icon: "🏅" },
    { label: "Avg SAT Score", value: "1380", icon: "✏️" },
  ];
  const cta = examResults?.cta as string ?? "Access Exam Portal";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Exam Results</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="p-4 rounded-xl bg-white border border-gray-100 text-center">
                  <span className="text-2xl mb-1 block">{s.icon}</span>
                  <span className="text-xl font-bold text-indigo-600">{s.value}</span>
                  <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25" style={{ background: accent }}>
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-indigo-100 via-violet-50 to-purple-100 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">📈</span>
                <p className="text-indigo-800 font-semibold">Results That Speak</p>
                <p className="text-indigo-600 text-sm mt-1">Check individual and school-wide reports</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ClubsAndSports({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const clubsAndSports = content?.clubsAndSports as Record<string, unknown> | undefined;
  const heading = clubsAndSports?.heading as string ?? "Find Your Community";
  const activities = (clubsAndSports?.items as Array<{ name: string; desc: string; emoji: string; gradient: string }>) ?? [
    { name: "Debate Team", desc: "Compete in regional and national debate tournaments.", emoji: "🎤", gradient: "from-indigo-100 to-violet-50" },
    { name: "Robotics Club", desc: "Design, build, and program competition robots.", emoji: "🤖", gradient: "from-violet-100 to-purple-50" },
    { name: "Student Council", desc: "Develop leadership skills and represent student voice.", emoji: "🗳️", gradient: "from-indigo-100 to-purple-50" },
    { name: "Basketball", desc: "JV and Varsity teams competing in the district league.", emoji: "🏀", gradient: "from-violet-100 to-indigo-50" },
    { name: "Yearbook Committee", desc: "Capture memories and design the school yearbook.", emoji: "📸", gradient: "from-indigo-100 to-violet-50" },
    { name: "Environmental Club", desc: "Sustainability projects, clean-ups, and awareness campaigns.", emoji: "🌱", gradient: "from-violet-100 to-purple-50" },
    { name: "Swim Team", desc: "Competitive swimming with top district rankings.", emoji: "🏊", gradient: "from-indigo-100 to-violet-50" },
    { name: "Drama Society", desc: "Fall plays, spring musicals, and theater workshops.", emoji: "🎭", gradient: "from-violet-100 to-indigo-50" },
    { name: "Chess Club", desc: "Strategic play, tournaments, and peer coaching.", emoji: "♟️", gradient: "from-indigo-100 to-purple-50" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Clubs & Sports</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">All Activities &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {activities.map((a, i) => (
            <motion.a key={a.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`group block p-5 rounded-2xl bg-gradient-to-br ${a.gradient} border border-gray-50`}>
              <span className="text-3xl mb-3 block">{a.emoji}</span>
              <h3 className="text-sm font-semibold text-gray-900">{a.name}</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{a.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareerGuidance({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const careerGuidance = content?.careerGuidance as Record<string, unknown> | undefined;
  const heading = careerGuidance?.heading as string ?? "Your Future Starts Here";
  const subtitle = careerGuidance?.subtitle as string ?? "Comprehensive resources to help students navigate their path after graduation.";
  const resources = (careerGuidance?.items as Array<{ title: string; desc: string; icon: string }>) ?? [
    { title: "College Counseling", desc: "One-on-one guidance on applications, essays, and financial aid.", icon: "📋" },
    { title: "Career Assessments", desc: "Discover your strengths and explore potential career paths.", icon: "🧠" },
    { title: "Internship Program", desc: "Gain real-world experience with local business partners.", icon: "💼" },
    { title: "Scholarship Database", desc: "Access hundreds of scholarship opportunities.", icon: "💰" },
    { title: "Resume Workshops", desc: "Build a standout resume for college and job applications.", icon: "📄" },
    { title: "Alumni Mentorship", desc: "Connect with successful graduates for guidance and advice.", icon: "🤝" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-3 block">Career Guidance</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {resources.map((r, i) => (
            <motion.a key={r.title} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group block p-6 rounded-2xl bg-white border border-gray-100 hover:border-indigo-200 hover:shadow-sm transition-all">
              <span className="text-3xl mb-3 block">{r.icon}</span>
              <h3 className="text-sm font-semibold text-gray-900">{r.title}</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{r.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SecondarySchool({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Courses", href: "#" },
            { label: "Exams", href: "#" },
            { label: "Clubs", href: "#" },
            { label: "Guidance", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Summit Weekly",
          subtitle: "College prep tips, exam updates, club news, and more \u2014 delivered weekly.",
          placeholder: "Your email",
        },
        footer: {
          description: "Preparing students for tomorrow's challenges with academic excellence and character development.",
          groups: [
            { title: "Academics", links: ["Course Catalog", "AP Program", "Exam Results", "Library"] },
            { title: "Student Life", links: ["Clubs & Sports", "Events", "Guidance", "Health"] },
            { title: "Admissions", links: ["Apply Now", "Tuition", "Visit Us", "FAQ"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter", "LinkedIn"],
          copyright: "© 2026 Summit Secondary School. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CourseCatalog category={category.slug} variantId={variant.id} />
      <ExamResults category={category.slug} variantId={variant.id} />
      <ClubsAndSports category={category.slug} variantId={variant.id} />
      <CareerGuidance category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "secondary", SecondarySchool);
