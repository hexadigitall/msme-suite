import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Accredited Online University · 50K+ Students Worldwide";
  const headlineFirst = hero?.headlineFirst as string ?? "Learn Anywhere,";
  const headlineAccent = hero?.headlineAccent as string ?? "Achieve Everywhere";
  const description = hero?.description as string ?? "Earn your accredited degree 100% online with flexible scheduling, interactive courses, and a global community of learners.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Degrees";
  const secondaryCta = hero?.secondaryCta as string ?? "Try Free Demo";
  const features = hero?.features as string[] ?? ["50K+ Students", "120+ Countries", "95% Satisfaction"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-violet-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-200/30 via-fuchsia-100/20 to-transparent" />
      <div className="absolute top-20 right-32 w-24 h-24 rounded-full bg-violet-200/20 animate-pulse" />
      <div className="absolute bottom-36 left-16 w-16 h-16 rounded-full bg-fuchsia-200/20 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-violet-700 bg-violet-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-600">{headlineAccent}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-violet-500/25 bg-violet-500 hover:bg-violet-600">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-violet-600 border border-violet-200 hover:border-violet-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((f: string, i: number) => (
                <span key={i} className="text-xs text-gray-400 font-medium">{f}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-violet-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">💻</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-fuchsia-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🌐</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-violet-100 via-fuchsia-50 to-violet-200 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-200 via-fuchsia-100 to-violet-300 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-violet-300 via-fuchsia-200 to-violet-400 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎓</div>
                  <p className="text-violet-900 font-medium text-sm">Education Without Borders</p>
                  <p className="text-violet-700 text-xs mt-1">100% online, fully accredited</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DegreePrograms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.degreePrograms as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Earn Your Degree Online";
  const subtitle = section?.subtitle as string ?? "Accredited bachelor's, master's, and certificate programs — 100% online";
  const cta = section?.cta as string ?? "All Programs →";
  const degrees = section?.degrees as Array<{ name: string; desc: string }> ?? [
    { name: "B.S. Computer Science", desc: "Programming, algorithms, AI, and software engineering" },
    { name: "B.A. Business Administration", desc: "Management, marketing, finance, and entrepreneurship" },
    { name: "B.S. Data Science", desc: "Statistics, machine learning, data visualization" },
    { name: "B.A. Psychology", desc: "Cognitive science, behavioral psychology, counseling" },
    { name: "B.S. Nursing (RN to BSN)", desc: "Bridge program for registered nurses" },
    { name: "M.B.A. Online", desc: "Executive MBA with live cohort sessions" },
    { name: "M.S. Cybersecurity", desc: "Network security, cryptography, ethical hacking" },
    { name: "M.Ed. Instructional Design", desc: "Curriculum development and edtech leadership" },
    { name: "Graduate Certificate in AI", desc: "Deep learning, NLP, computer vision" },
  ];
  const icons = ["💻", "📊", "📈", "🧠", "🏥", "👔", "🔒", "📚", "🤖"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Degree Programs</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {degrees.map((d: { name: string; desc: string }, i: number) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-100">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{d.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardMockup({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.dashboardMockup as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your Learning Hub";
  const subtitle = section?.subtitle as string ?? "Track progress, manage courses, and stay connected — all in one place";
  const stats = section?.stats as Array<{ label: string; value: string; change: string }> ?? [
    { label: "Courses Completed", value: "12", change: "+2 this month" },
    { label: "Current GPA", value: "3.8", change: "Top 10% of class" },
    { label: "Credits Earned", value: "48", change: "60% toward degree" },
    { label: "Active Courses", value: "4", change: "On track for semester" },
  ];
  const statIcons = ["📚", "⭐", "🎯", "📋"];
  const deadlineTitle = section?.deadlineTitle as string ?? "Upcoming Deadlines";
  const upcoming = section?.upcoming as Array<{ course: string; due: string; type: string }> ?? [
    { course: "CS 301: Data Structures", due: "Tomorrow, 11:59 PM", type: "Assignment" },
    { course: "MKT 202: Digital Marketing", due: "Wed, 2:00 PM", type: "Live Session" },
    { course: "PSY 101: Intro to Psychology", due: "Fri, 11:59 PM", type: "Quiz" },
    { course: "BUS 400: Capstone Project", due: "Dec 15, 11:59 PM", type: "Milestone" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Student Dashboard</span>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h2>
          <p className="text-gray-500 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s: { label: string; value: string; change: string }, i: number) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{statIcons[i]}</span>
                <span className="text-xs text-green-600 font-medium">{s.change}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2, ease }} className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{deadlineTitle}</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {upcoming.map((u: { course: string; due: string; type: string }, i: number) => (
              <motion.div key={u.course} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.04, ease }} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full mt-1.5 ${i === 0 ? "bg-red-400" : i === 1 ? "bg-amber-400" : "bg-violet-400"}`} />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{u.course}</h4>
                    <p className="text-xs text-gray-500">{u.type}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">{u.due}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FlexibleScheduling({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.flexibleScheduling as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Learn on Your Terms";
  const description = section?.description as string ?? "Designed for working adults, parents, and lifelong learners. Our flexible model fits your life, not the other way around.";
  const cta = section?.cta as string ?? "View Academic Calendar";
  const features = section?.features as Array<{ title: string; desc: string }> ?? [
    { title: "Self-Paced Learning", desc: "Access course materials 24/7 and study at your own rhythm." },
    { title: "Live Sessions", desc: "Weekly live classes with professors and peer discussion groups." },
    { title: "Mobile App", desc: "Full course access from your phone — learn on the go." },
    { title: "8-Week Terms", desc: "Year-round enrollment with 6 start dates per year." },
    { title: "Async Discussions", desc: "Engage with classmates and instructors across time zones." },
    { title: "1:1 Mentoring", desc: "Dedicated academic advisor and faculty office hours." },
  ];
  const icons = ["⏱️", "🎥", "📱", "📅", "💬", "👤"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Flexible Scheduling</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-4">
              {features.map((f: { title: string; desc: string }, i: number) => (
                <motion.div key={f.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06, ease }} className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-violet-50 to-fuchsia-50 border border-violet-100">
                  <span className="text-xl">{icons[i]}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-xs text-gray-500">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-violet-500/25 bg-violet-500 hover:bg-violet-600">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-violet-100 via-fuchsia-50 to-violet-200 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">🗓️</span>
                <p className="text-violet-800 font-semibold">6 Start Dates Per Year</p>
                <p className="text-violet-600 text-sm mt-1">Next term begins soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GlobalAlumni({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.globalAlumni as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "A Worldwide Community";
  const subtitle = section?.subtitle as string ?? "Across 120+ countries, our alumni are making an impact";
  const regions = section?.regions as Array<{ region: string; count: string }> ?? [
    { region: "North America", count: "18,000+" },
    { region: "Europe", count: "12,000+" },
    { region: "Asia Pacific", count: "10,000+" },
    { region: "Africa", count: "5,000+" },
    { region: "Latin America", count: "4,000+" },
    { region: "Middle East", count: "1,500+" },
  ];
  const regionIcons = ["🇺🇸", "🇪🇺", "🌏", "🌍", "🌎", "🕌"];
  const stories = section?.stories as Array<{ name: string; degree: string; location: string; quote: string }> ?? [
    { name: "Amara Osei", degree: "B.S. Computer Science", location: "Accra, Ghana", quote: "Nova let me earn a world-class degree while working full-time. It changed my life." },
    { name: "Liam Connolly", degree: "M.B.A. Online", location: "Dublin, Ireland", quote: "The flexibility and quality exceeded my expectations. I was promoted before graduation." },
    { name: "Sofia Reyes", degree: "B.A. Psychology", location: "Bogotá, Colombia", quote: "As a single mom, the self-paced format made my degree possible. I graduated with honors." },
  ];
  const storyIcons = ["💻", "📈", "🎓"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Global Alumni</span>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h2>
          <p className="text-gray-500 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {regions.map((r: { region: string; count: string }, i: number) => (
            <motion.div key={r.region} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm text-center">
              <span className="text-3xl mb-2 block">{regionIcons[i]}</span>
              <h3 className="text-sm font-semibold text-gray-900">{r.region}</h3>
              <p className="text-xs text-violet-600 font-medium">{r.count}</p>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((s: { name: string; degree: string; location: string; quote: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <span className="text-2xl mb-3 block">{storyIcons[i]}</span>
              <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">&ldquo;{s.quote}&rdquo;</p>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <p className="text-xs text-gray-500">{s.degree}</p>
                <p className="text-xs text-violet-600">{s.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OnlineUniversity({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Degrees", href: "#" },
            { label: "Dashboard", href: "#" },
            { label: "Schedule", href: "#" },
            { label: "Alumni", href: "#" },
          ],
          cta: { label: "Enroll Now", href: "#" },
          search: true,
        },
        newsletter: {
          title: "Nova Learn Weekly",
          subtitle: "Tips for online learning success, new course announcements, and alumni stories delivered to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Accredited online education for a connected world. Learn anywhere, achieve everywhere.",
          groups: [
            { title: "Degrees", links: ["Bachelor's", "Master's", "Certificates", "Tuition"] },
            { title: "Student Life", links: ["Dashboard", "Orientation", "Library", "Support"] },
            { title: "About", links: ["Accreditation", "Faculty", "Careers", "Contact"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter"],
          copyright: "© 2026 Nova Online University. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <DegreePrograms category={category.slug} variantId={variant.id} />
      <DashboardMockup category={category.slug} variantId={variant.id} />
      <FlexibleScheduling category={category.slug} variantId={variant.id} />
      <GlobalAlumni category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("university", "online-university", OnlineUniversity);
