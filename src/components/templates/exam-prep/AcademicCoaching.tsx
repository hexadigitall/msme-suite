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
    badge: "Personalized academic mentorship",
    headlineFirst: "Unlock Your",
    headlineSecond: "Full Potential.",
    description: "One-on-one academic coaching designed to build confidence, improve study habits, and achieve measurable results.",
    primaryCta: "Get Started",
    secondaryCta: "See Packages",
    features: ["5K+ Students", "92% Improvement", "1:1 Coaching"],
  };
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-emerald-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-emerald-600">{headlineSecond}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-emerald-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-emerald-800 font-semibold text-sm">Personalized Coaching</p>
                  <p className="text-emerald-600 text-xs mt-1">Your goals, our expertise</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-emerald-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-emerald-600">92%</div>
                  <div className="text-[10px] text-emerald-400">Improvement Rate</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const packages = [
  { name: "Starter", price: "$199", period: "/month", desc: "Foundational coaching for building study habits and academic confidence.", features: ["2 sessions per week", "Study plan creation", "Email support", "Progress reports"], highlighted: false, gradient: "from-emerald-100 to-teal-50" },
  { name: "Accelerator", price: "$349", period: "/month", desc: "Intensive coaching with personalized strategies for measurable improvement.", features: ["3 sessions per week", "Custom study plan", "Priority email & chat", "Weekly progress tracking", "Parent check-ins"], highlighted: true, gradient: "from-emerald-500 to-teal-600" },
  { name: "Premium", price: "$599", period: "/month", desc: "All-inclusive coaching with unlimited support and holistic academic guidance.", features: ["4 sessions per week", "Unlimited messaging", "Subject-specific tutoring", "Test prep integration", "Monthly reviews", "College guidance"], highlighted: false, gradient: "from-teal-100 to-emerald-50" },
];

function CoachingPackages({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.coachingPackages as {
    heading: string;
    subtitle: string;
    packages: { name: string; price: string; period: string; desc: string; features: string[]; highlighted: boolean }[];
  }) ?? {
    heading: "Choose Your Path",
    subtitle: "Flexible coaching plans tailored to your needs",
    packages: packages,
  };
  const items = section.packages.map((p) => {
    const match = packages.find((d) => d.name === p.name);
    return { ...p, gradient: match?.gradient ?? "from-emerald-100 to-teal-50" };
  });
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Packages</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`relative p-6 rounded-2xl ${p.highlighted ? "bg-gradient-to-br from-emerald-600 to-teal-600 text-white" : "bg-white border border-gray-100"} transition-colors`}>
              {p.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-emerald-600 text-[10px] font-semibold px-3 py-1 rounded-full shadow-sm">Most Popular</div>
              )}
              <h3 className={`text-lg font-semibold ${p.highlighted ? "text-white" : "text-gray-900"} mb-1`}>{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-3xl font-bold ${p.highlighted ? "text-white" : "text-gray-900"}`}>{p.price}</span>
                <span className={`text-sm ${p.highlighted ? "text-white/70" : "text-gray-400"}`}>{p.period}</span>
              </div>
              <p className={`text-xs mb-5 ${p.highlighted ? "text-white/80" : "text-gray-500"}`}>{p.desc}</p>
              <ul className="space-y-2.5 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs">
                    <svg className={`w-3.5 h-3.5 flex-shrink-0 ${p.highlighted ? "text-white" : "text-emerald-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${p.highlighted ? "bg-white text-emerald-700 hover:bg-emerald-50" : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-600/25"}`}>Choose {p.name}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stories = [
  { name: "Maya Johnson", school: "Lincoln High", grade: "A– to A+", quote: "My coach helped me completely transform my study approach. I went from dreading exams to actually feeling confident.", image: "M" },
  { name: "Alex Rivera", school: "Westbrook Academy", grade: "B to A", quote: "The personalized attention made all the difference. I finally understand how to study effectively.", image: "A" },
  { name: "Sophia Kim", school: "Northside Prep", grade: "C+ to A–", quote: "I was struggling with time management. My coach gave me tools I still use every day.", image: "S" },
  { name: "Ethan Patel", school: "Summit School", grade: "B– to A–", quote: "The progress tracking kept me accountable and motivated. I exceeded my own expectations.", image: "E" },
];

function SuccessStories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.successStories as {
    heading: string;
    subtitle: string;
    stories: { name: string; school: string; grade: string; quote: string }[];
  }) ?? {
    heading: "Real Students, Real Results",
    subtitle: "Hear from students who transformed their academic journey",
    stories: stories,
  };
  const items = section.stories.map((s) => {
    const match = stories.find((d) => d.name === s.name);
    return { ...s, image: match?.image ?? s.name[0] };
  });
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Success Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-emerald-100 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center text-lg font-bold text-emerald-700 flex-shrink-0">{s.image}</div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                    <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{s.grade}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{s.school}</p>
                  <p className="text-sm text-gray-600 italic leading-relaxed">{s.quote}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const slots = [
  { day: "Monday", times: ["9:00 am", "10:30 am", "1:00 pm", "3:00 pm"] },
  { day: "Tuesday", times: ["9:00 am", "11:00 am", "2:00 pm", "4:00 pm"] },
  { day: "Wednesday", times: ["10:00 am", "11:30 am", "2:00 pm", "5:00 pm"] },
  { day: "Thursday", times: ["9:00 am", "10:00 am", "1:30 pm", "3:30 pm"] },
  { day: "Friday", times: ["9:00 am", "11:00 am", "2:00 pm", "4:30 pm"] },
];

function SessionBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.sessionBooking as {
    heading: string;
    subtitle: string;
    slots: { day: string; times: string[] }[];
  }) ?? {
    heading: "Book a Session",
    subtitle: "Schedule your coaching session at a time that works for you",
    slots: slots,
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Booking</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{section.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{section.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 max-w-4xl mx-auto">
          {section.slots.map((d, i) => (
            <motion.div key={d.day} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} className="p-4 rounded-2xl bg-white border border-gray-100 hover:border-emerald-100 transition-colors">
              <h3 className="text-xs font-semibold text-gray-900 text-center mb-3">{d.day}</h3>
              <div className="space-y-2">
                {d.times.map((t) => (
                  <a key={t} href="#" className="block text-center text-[11px] text-emerald-600 bg-emerald-50 hover:bg-emerald-100 py-2 rounded-lg transition-colors">{t}</a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const progressAreas = [
  { label: "Study Habits", progress: 85, color: "from-emerald-400 to-teal-500", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { label: "Subject Mastery", progress: 72, color: "from-teal-400 to-emerald-500", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { label: "Test Readiness", progress: 68, color: "from-emerald-300 to-teal-400", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Time Management", progress: 91, color: "from-teal-300 to-emerald-500", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
];

function ProgressTracking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = (content?.progressTracking as {
    heading: string;
    description: string;
    cta: string;
    areas: { label: string; progress: number }[];
    visualTitle: string;
    visualSubtitle: string;
  }) ?? {
    heading: "Track Your Growth",
    description: "Monitor your development across key academic areas with detailed analytics and personalized recommendations.",
    cta: "View Full Dashboard",
    areas: progressAreas,
    visualTitle: "Growth Analytics",
    visualSubtitle: "Up 23% this semester",
  };
  const areas = section.areas.map((p) => {
    const match = progressAreas.find((d) => d.label === p.label);
    return { ...p, color: match?.color ?? "from-emerald-400 to-teal-500", icon: match?.icon ?? "" };
  });
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Progress</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{section.heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{section.description}</p>
            <div className="space-y-5">
              {areas.map((p, i) => (
                <div key={p.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={p.icon} />
                      </svg>
                      <span className="text-gray-700 font-medium">{p.label}</span>
                    </div>
                    <span className="text-gray-900 font-semibold">{p.progress}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.progress}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }} className={`h-full rounded-full bg-gradient-to-r ${p.color}`} />
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/25">{section.cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-emerald-50 to-teal-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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

export default function AcademicCoaching({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Packages", href: "#" },
            { label: "Stories", href: "#" },
            { label: "Booking", href: "#" },
            { label: "Progress", href: "#" },
          ],
          cta: { label: "Book a Session", href: "#" },
        },
        newsletter: {
          title: "Start Your Journey",
          subtitle: "Weekly academic tips, success stories, and exclusive coaching offers in your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Empowering students through personalized academic coaching since 2015.",
          groups: [
            { title: "Programs", links: ["Starter", "Accelerator", "Premium", "Custom"] },
            { title: "Resources", links: ["Blog", "Study Tips", "FAQ", "Support"] },
            { title: "Connect", links: ["Instagram", "YouTube", "LinkedIn", "Twitter"] },
          ],
          socials: ["Instagram", "YouTube", "Twitter"],
          copyright: "© 2026 AceCoach. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CoachingPackages category={category.slug} variantId={variant.id} />
      <SuccessStories category={category.slug} variantId={variant.id} />
      <SessionBooking category={category.slug} variantId={variant.id} />
      <ProgressTracking category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("exam-prep", "coaching", AcademicCoaching);
