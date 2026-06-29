import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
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
    badge: "Results that speak",
    headlineFirst: "Ace Your Exam.",
    headlineSecond: "Guaranteed.",
    description: "Personalized test prep with AI-powered practice tests, real-time score tracking, and proven strategies to maximize your score.",
    primaryCta: "Take a Free Test",
    secondaryCta: "View Courses",
    features: ["50K+ Students", "98% Satisfaction", "Avg +180 Pts"],
  };
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-amber-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-amber-600">{headlineSecond}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-amber-600 hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-amber-200 via-orange-100 to-amber-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <p className="text-amber-800 font-semibold text-sm">Score Guarantee</p>
                  <p className="text-amber-600 text-xs mt-1">Improve or your money back</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-amber-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-amber-600">+180</div>
                  <div className="text-[10px] text-amber-400">Avg Pts Gain</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const practiceTests = [
  { name: "SAT Full-Length", questions: 154, duration: "3h 15m", difficulty: "Adaptive", accuracy: 86, gradient: "from-amber-500 to-orange-600" },
  { name: "ACT Practice", questions: 215, duration: "2h 55m", difficulty: "Medium", accuracy: 79, gradient: "from-orange-400 to-amber-500" },
  { name: "GRE Verbal", questions: 40, duration: "1h", difficulty: "Hard", accuracy: 82, gradient: "from-amber-400 to-orange-500" },
  { name: "GMAT Quant", questions: 31, duration: "62m", difficulty: "Hard", accuracy: 74, gradient: "from-orange-500 to-amber-600" },
  { name: "LSAT Logic", questions: 24, duration: "35m", difficulty: "Advanced", accuracy: 71, gradient: "from-amber-300 to-orange-400" },
  { name: "TOEFL iBT", questions: 56, duration: "3h", difficulty: "Medium", accuracy: 91, gradient: "from-orange-300 to-amber-400" },
];

function PracticeTests({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.practiceTests as {
    heading: string;
    subtitle: string;
    cta: string;
    tests: { name: string; questions: number; duration: string; difficulty: string; accuracy: number }[];
  }) ?? {
    heading: "Real Test Experience",
    subtitle: "Timed, adaptive practice tests that mirror the real exam",
    cta: "View All →",
    tests: practiceTests,
  };
  const tests = section.tests.map((t) => {
    const match = practiceTests.find((d) => d.name === t.name);
    return { ...t, gradient: match?.gradient ?? "from-amber-500 to-orange-600" };
  });
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-500 font-semibold mb-2 block">Practice Tests</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {tests.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-amber-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${t.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-white/40">{t.name.split(" ")[0]}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{t.difficulty}</span>
                <span className="text-[11px] text-gray-400">{t.duration}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{t.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{t.questions} questions</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Accuracy: {t.accuracy}%</span>
                <a href="#" className="text-xs font-medium text-amber-600 hover:text-amber-700">Start →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const scoreHistory = [
  { label: "SAT Math", score: 720, target: 800, color: "from-amber-500 to-orange-500" },
  { label: "SAT Reading", score: 680, target: 750, color: "from-orange-400 to-amber-400" },
  { label: "ACT English", score: 30, target: 34, color: "from-amber-400 to-orange-500" },
  { label: "ACT Science", score: 28, target: 32, color: "from-orange-500 to-amber-600" },
];

function ScoreTracking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.scoreTracking as {
    heading: string;
    description: string;
    cta: string;
    scores: { label: string; score: number; target: number }[];
    visualTitle: string;
    visualSubtitle: string;
  }) ?? {
    heading: "Track Every Point",
    description: "Detailed score analysis with section breakdowns, progress trends, and personalized improvement plans to help you reach your target.",
    cta: "View Full Report",
    scores: scoreHistory,
    visualTitle: "Score Projection",
    visualSubtitle: "On track to exceed target",
  };
  const scores = section.scores.map((s) => {
    const match = scoreHistory.find((d) => d.label === s.label);
    return { ...s, color: match?.color ?? "from-amber-500 to-orange-500" };
  });
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-500 font-semibold mb-2 block">Score Tracking</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{section.heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{section.description}</p>
            <div className="space-y-5">
              {scores.map((s, i) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-700 font-medium">{s.label}</span>
                    <span className="text-gray-900 font-semibold">{s.score}/{s.target}</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${(s.score / s.target) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }} className={`h-full rounded-full bg-gradient-to-r ${s.color}`} />
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-amber-600 hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/25">{section.cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">{section.visualTitle}</p>
                <p className="text-gray-400 text-sm mt-1">{section.visualSubtitle}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const metrics = [
  { label: "Students Tutored", value: "52,000+", change: "+12% this year", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", gradient: "from-amber-500 to-orange-600" },
  { label: "Avg Score Gain", value: "180", change: "points improvement", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", gradient: "from-orange-500 to-amber-600" },
  { label: "Success Rate", value: "98%", change: "would recommend us", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", gradient: "from-amber-400 to-orange-500" },
  { label: "Top Scores", value: "1,540", change: "SAT 1600 scorers", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", gradient: "from-orange-400 to-amber-500" },
];

function SuccessMetrics({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.successMetrics as {
    heading: string;
    subtitle: string;
    metrics: { label: string; value: string; change: string }[];
  }) ?? {
    heading: "Proven Results",
    subtitle: "Data-driven outcomes that speak for themselves",
    metrics: metrics,
  };
  const items = section.metrics.map((m) => {
    const match = metrics.find((d) => d.label === m.label);
    return { ...m, icon: match?.icon ?? "", gradient: match?.gradient ?? "from-amber-500 to-orange-600" };
  });
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-500 font-semibold mb-2 block">Success Metrics</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-amber-100 transition-colors">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${m.gradient} flex items-center justify-center mb-3`}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={m.icon} />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900">{m.value}</p>
              <p className="text-xs text-gray-500 mt-1">{m.label}</p>
              <p className="text-[11px] text-amber-500/70 mt-0.5">{m.change}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const courses = [
  { name: "SAT Complete Prep", desc: "Full curriculum covering Math, Reading & Writing with 20 practice tests", duration: "12 weeks", level: "All Levels", students: 8450, gradient: "from-amber-100 to-orange-50" },
  { name: "ACT Bootcamp", desc: "Intensive course with section-specific strategies and timed drills", duration: "8 weeks", level: "Intermediate", students: 5600, gradient: "from-orange-100 to-amber-50" },
  { name: "GRE 6-Week Sprint", desc: "Focused verbal and quant review with full-length practice exams", duration: "6 weeks", level: "Advanced", students: 3200, gradient: "from-amber-50 to-orange-100" },
  { name: "GMAT Foundations", desc: "Build core quant and verbal skills with structured lesson plans", duration: "10 weeks", level: "Beginner", students: 2800, gradient: "from-orange-50 to-amber-100" },
  { name: "LSAT Logic Mastery", desc: "Deep dive into logical reasoning, analytical thinking, and reading comp", duration: "8 weeks", level: "Advanced", students: 1900, gradient: "from-amber-100 to-orange-100" },
  { name: "TOEFL iBT Prep", desc: "Comprehensive prep for all four sections: Reading, Listening, Speaking, Writing", duration: "6 weeks", level: "Beginner", students: 4100, gradient: "from-orange-100 to-amber-50" },
];

function CourseCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.courseCatalog as {
    heading: string;
    subtitle: string;
    cta: string;
    courses: { name: string; desc: string; duration: string; level: string; students: number }[];
  }) ?? {
    heading: "Find Your Course",
    subtitle: "Expert-led prep courses for every major exam",
    cta: "View All →",
    courses: courses,
  };
  const items = section.courses.map((c) => {
    const match = courses.find((d) => d.name === c.name);
    return { ...c, gradient: match?.gradient ?? "from-amber-100 to-orange-50" };
  });
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-500 font-semibold mb-2 block">Course Catalog</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">{section.cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-amber-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${c.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-amber-700/30">{c.name.split(" ")[0]}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{c.level}</span>
                <span className="text-[11px] text-gray-400">{c.duration}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{c.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{c.students.toLocaleString()} enrolled</span>
                <a href="#" className="text-xs font-medium text-amber-600 hover:text-amber-700">Enroll →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TestPrepCenter({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Practice", href: "#" },
            { label: "Scores", href: "#" },
            { label: "Courses", href: "#" },
            { label: "Success", href: "#" },
          ],
          cta: { label: "Start Practicing", href: "#" },
        },
        newsletter: {
          title: "Get Test Day Ready",
          subtitle: "Weekly tips, practice questions, and study strategies delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Helping students achieve their target scores since 2010.",
          groups: [
            { title: "Programs", links: ["SAT Prep", "ACT Prep", "GRE Prep", "GMAT Prep"] },
            { title: "Resources", links: ["Practice Tests", "Study Guides", "Blog", "FAQ"] },
            { title: "Contact", links: ["(555) 234-5678", "hello@testprep.com", "120 Study Ave", "Mon–Fri 8am–8pm"] },
          ],
          socials: ["Instagram", "TikTok", "YouTube"],
          copyright: "© 2026 TestPrep. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <PracticeTests category={category.slug} variantId={variant.id} />
      <ScoreTracking category={category.slug} variantId={variant.id} />
      <SuccessMetrics category={category.slug} variantId={variant.id} />
      <CourseCatalog category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("exam-prep", "test-prep", TestPrepCenter);
