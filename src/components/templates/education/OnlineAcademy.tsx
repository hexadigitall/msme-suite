import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Learn anywhere, anytime";
  const headline = hero?.headline as string ?? "Your Future, Online";
  const [h1, ...hRest] = headline.split(", ");
  const h2 = hRest.join(", ");
  const description = hero?.description as string ?? "Expert-led courses, interactive learning tools, and a supportive community — all from the comfort of your home.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Courses";
  const secondaryCta = hero?.secondaryCta as string ?? "Take a Tour";
  const features = (hero?.features as string[]) ?? ["200+ Courses", "15K+ Learners", "4.8★ Rating"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-violet-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1},
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">{h2}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-violet-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-violet-700 bg-violet-50 hover:bg-violet-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-100 via-fuchsia-50 to-violet-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-violet-200 via-fuchsia-100 to-violet-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-violet-800 font-semibold text-sm">Digital Learning</p>
                  <p className="text-violet-600 text-xs mt-1">Interactive & engaging</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-violet-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-violet-600">15K</div>
                  <div className="text-[10px] text-violet-400">Active Learners</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CourseLibrary({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const courseLibrary = content?.courseLibrary as Record<string, unknown> | undefined;
  const heading = courseLibrary?.heading as string ?? "Explore Our Library";
  const subtitle = courseLibrary?.subtitle as string ?? "200+ expert-led courses across every topic";
  const courses = (courseLibrary?.items as Array<{ name: string; desc: string; duration: string; level: string; students: number; gradient: string }>) ?? [
    { name: "Web Development Bootcamp", desc: "HTML, CSS, JavaScript, React & Node.js full-stack", duration: "12 weeks", level: "Beginner", students: 2340, gradient: "from-violet-100 to-fuchsia-50" },
    { name: "Data Science Foundation", desc: "Python, statistics, machine learning & data viz", duration: "10 weeks", level: "Intermediate", students: 1890, gradient: "from-fuchsia-100 to-violet-50" },
    { name: "Digital Marketing Mastery", desc: "SEO, content strategy, analytics & paid media", duration: "8 weeks", level: "Beginner", students: 1560, gradient: "from-violet-50 to-fuchsia-100" },
    { name: "UX/UI Design Pro", desc: "User research, wireframing, prototyping & Figma", duration: "10 weeks", level: "Intermediate", students: 1200, gradient: "from-fuchsia-50 to-violet-100" },
    { name: "Mobile App Development", desc: "React Native, Swift fundamentals & app deployment", duration: "12 weeks", level: "Intermediate", students: 980, gradient: "from-violet-100 to-fuchsia-100" },
    { name: "Business & Entrepreneurship", desc: "Business planning, finance, marketing & scaling", duration: "8 weeks", level: "Beginner", students: 1100, gradient: "from-fuchsia-100 to-violet-50" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Courses</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {courses.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${c.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-violet-700/30">{c.name[0]}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">{c.level}</span>
                <span className="text-[11px] text-gray-400">{c.duration}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{c.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{c.students.toLocaleString()} enrolled</span>
                <a href="#" className="text-xs font-medium text-violet-600 hover:text-violet-700">Enroll &rarr;</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningDashboard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const learningDashboard = content?.learningDashboard as Record<string, unknown> | undefined;
  const heading = learningDashboard?.heading as string ?? "Your Learning at a Glance";
  const subtitle = learningDashboard?.subtitle as string ?? "Track your progress, celebrate milestones, stay motivated";
  const widgets = (learningDashboard?.items as Array<{ label: string; value: string; change: string; icon: string; gradient: string }>) ?? [
    { label: "Courses in Progress", value: "4", change: "+1 this week", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", gradient: "from-violet-500 to-fuchsia-600" },
    { label: "Hours Learned", value: "28", change: "+5 this week", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", gradient: "from-fuchsia-500 to-pink-600" },
    { label: "Completed", value: "6", change: "2 certificates earned", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", gradient: "from-violet-400 to-fuchsia-500" },
    { label: "Streak", value: "12", change: "days in a row", icon: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z", gradient: "from-fuchsia-400 to-violet-600" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Dashboard</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {widgets.map((w, i) => (
            <motion.div key={w.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${w.gradient} flex items-center justify-center mb-3`}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={w.icon} />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900">{w.value}</p>
              <p className="text-xs text-gray-500 mt-1">{w.label}</p>
              <p className="text-[11px] text-violet-500/70 mt-0.5">{w.change}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressTracking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const progressTracking = content?.progressTracking as Record<string, unknown> | undefined;
  const heading = progressTracking?.heading as string ?? "Track Your Learning Journey";
  const description = progressTracking?.description as string ?? "Visual progress tracking with milestone celebrations keeps you motivated and on target to achieve your goals.";
  const progressData = (progressTracking?.items as Array<{ label: string; progress: number; color: string }>) ?? [
    { label: "Web Development Bootcamp", progress: 72, color: "from-violet-500 to-fuchsia-500" },
    { label: "Data Science Foundation", progress: 45, color: "from-fuchsia-500 to-pink-500" },
    { label: "Digital Marketing Mastery", progress: 90, color: "from-violet-400 to-fuchsia-400" },
    { label: "UX/UI Design Pro", progress: 28, color: "from-fuchsia-400 to-pink-500" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Progress</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            <div className="space-y-5">
              {progressData.map((p, i) => (
                <div key={p.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-700 font-medium">{p.label}</span>
                    <span className="text-gray-900 font-semibold">{p.progress}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.progress}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.1, ease }} className={`h-full rounded-full bg-gradient-to-r ${p.color}`} />
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-violet-600/25">View Full Progress</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Achievement Badges</p>
                <p className="text-gray-400 text-sm mt-1">8 badges earned this month</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CommunityForum({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const communityForum = content?.communityForum as Record<string, unknown> | undefined;
  const heading = communityForum?.heading as string ?? "Learn Together";
  const subtitle = communityForum?.subtitle as string ?? "Join the discussion with 15,000+ fellow learners";
  const threads = (communityForum?.items as Array<{ title: string; author: string; replies: number; time: string; tags: string[] }>) ?? [
    { title: "Tips for staying consistent with online learning", author: "Alex M.", replies: 24, time: "2h ago", tags: ["Study Tips", "Motivation"] },
    { title: "Web Dev Bootcamp — Week 3 check-in thread", author: "Sarah K.", replies: 18, time: "5h ago", tags: ["Web Dev", "Bootcamp"] },
    { title: "Looking for study buddies for Data Science course", author: "James L.", replies: 12, time: "1d ago", tags: ["Data Science", "Study Group"] },
    { title: "Share your portfolio projects and get feedback", author: "Priya R.", replies: 36, time: "3h ago", tags: ["Portfolio", "Feedback"] },
    { title: "Best resources for learning UX research methods", author: "Maya T.", replies: 15, time: "1d ago", tags: ["UX Design", "Resources"] },
    { title: "Career transition stories — from marketing to tech", author: "David W.", replies: 28, time: "6h ago", tags: ["Career", "Stories"] },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Community</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {threads.map((t, i) => (
            <motion.a key={t.title} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                {t.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{t.title}</h3>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>by {t.author}</span>
                <div className="flex items-center gap-3">
                  <span>{t.replies} replies</span>
                  <span>{t.time}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OnlineAcademy({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Courses", href: "#" },
            { label: "Dashboard", href: "#" },
            { label: "Progress", href: "#" },
            { label: "Community", href: "#" },
          ],
          cta: { label: "Start Learning", href: "#" },
        },
        newsletter: {
          title: "Never Stop Learning",
          subtitle: "Get weekly course recommendations, learning tips, and community highlights delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Empowering learners worldwide with accessible, high-quality online education.",
          groups: [
            { title: "Explore", links: ["All Courses", "Categories", "Instructors", "Pricing"] },
            { title: "Support", links: ["Help Center", "Community Guidelines", "Technical Support", "FAQs"] },
            { title: "Connect", links: ["Twitter", "Discord", "YouTube", "LinkedIn"] },
          ],
          socials: ["Twitter", "Discord", "YouTube"],
          copyright: "\u00a9 2026 OnlineAcademy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CourseLibrary category={category.slug} variantId={variant.id} />
      <LearningDashboard category={category.slug} variantId={variant.id} />
      <ProgressTracking category={category.slug} variantId={variant.id} />
      <CommunityForum category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("education", "online", OnlineAcademy);
