import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Find Your Rhythm";
  const headlineFirst = hero?.headlineFirst as string ?? "Move with";
  const headlineAccent = hero?.headlineAccent as string ?? "Purpose & Grace";
  const description = hero?.description as string ?? "From ballet to hip hop, our classes inspire confidence, creativity, and joy through movement.";
  const primaryCta = hero?.primaryCta as string ?? "View Class Schedule";
  const secondaryCta = hero?.secondaryCta as string ?? "Meet Instructors";
  const features = hero?.features as string[] ?? ["15+ Class Types", "8 Studios", "All Ages"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/80 text-pink-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-pink-400">{headlineAccent}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-pink-400 hover:bg-pink-500 transition-all shadow-lg shadow-pink-400/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-pink-500 border border-pink-200 hover:border-pink-300 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string, i: number) => (
                <span key={i} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-pink-700 font-semibold text-sm">Dance with Heart</p>
                  <p className="text-pink-500 text-xs mt-1">Every step tells a story</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-pink-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-pink-500">500+</div>
                  <div className="text-[10px] text-pink-300">Students</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ClassSchedule({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.classSchedule as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Weekly Class Schedule";
  const subtitle = section?.subtitle as string ?? "Find the perfect class for your level and style";
  const schedule = section?.schedule as Array<{ time: string; mon: string; tue: string; wed: string; thu: string; fri: string }> ?? [
    { time: "9:00 AM", mon: "Ballet I", tue: "Pilates", wed: "Ballet I", thu: "Pilates", fri: "Open Floor" },
    { time: "10:30 AM", mon: "Hip Hop", tue: "Contemporary", wed: "Hip Hop", thu: "Contemporary", fri: "Jazz Funk" },
    { time: "12:00 PM", mon: "Lunch Flow", tue: "Lunch Flow", wed: "Lunch Flow", thu: "Lunch Flow", fri: "Lunch Flow" },
    { time: "2:00 PM", mon: "Tap", tue: "Musical Theater", wed: "Tap", thu: "Musical Theater", fri: "Ballroom" },
    { time: "4:00 PM", mon: "Ballet II", tue: "Acro", wed: "Ballet II", thu: "Acro", fri: "Contemporary" },
    { time: "5:30 PM", mon: "Teen Hip Hop", tue: "Teen Ballet", wed: "Teen Hip Hop", thu: "Teen Ballet", fri: "Teen Jazz" },
    { time: "7:00 PM", mon: "Adult Ballet", tue: "Salsa", wed: "Adult Ballet", thu: "Salsa", fri: "Social Dance" },
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-pink-400 font-semibold mb-2 block">Schedule</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Time</th>
                {days.map((d) => (
                  <th key={d} className="py-3 px-4 text-xs font-semibold text-pink-500 uppercase tracking-wider text-center">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row: { time: string; mon: string; tue: string; wed: string; thu: string; fri: string }, i: number) => (
                <motion.tr key={row.time} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04, ease }} className="border-t border-pink-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{row.time}</td>
                  {days.map((d) => {
                    const dayKey = d.toLowerCase() as keyof typeof row;
                    const val = row[dayKey];
                    return (
                      <td key={d} className="py-3 px-4 text-center">
                        {val ? (
                          <span className="inline-block px-3 py-1.5 rounded-lg bg-gradient-to-br from-pink-50 to-rose-50 text-xs font-medium text-pink-700">{val}</span>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function PerformanceGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.performanceGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Performance Moments";
  const subtitle = section?.subtitle as string ?? "Capturing the energy and artistry of our dancers";
  const cta = section?.cta as string ?? "View All →";
  const galleryItems = section?.gallery as Array<{ label: string }> ?? [
    { label: "Ballet Recital" }, { label: "Hip Hop Workshop" }, { label: "Contemporary Flow" },
    { label: "Tap Showcase" }, { label: "Jazz Ensemble" }, { label: "Annual Gala" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-pink-400 font-semibold mb-2 block">Gallery</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-pink-500 hover:text-pink-600 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((g: { label: string }, i: number) => (
            <motion.div key={g.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${["from-pink-200", "from-rose-200", "from-pink-300", "from-rose-300", "from-pink-100", "from-rose-100"][i]} ${["to-rose-200", "to-pink-300", "to-rose-300", "to-pink-200", "to-rose-200", "to-pink-300"][i]} flex items-center justify-center`}>
              <div className="text-center">
                <svg className="w-10 h-10 mx-auto text-white/60 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-white font-semibold text-sm">{g.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstructorProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.instructorProfiles as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Our Instructors";
  const subtitle = section?.subtitle as string ?? "Passionate professionals dedicated to your growth";
  const instructors = section?.instructors as Array<{ name: string; styles: string; bio: string }> ?? [
    { name: "Sofia Reyes", styles: "Ballet, Contemporary, Pointe", bio: "Former principal dancer with American Ballet Theatre" },
    { name: "Darnell Brooks", styles: "Hip Hop, Breaking, Krump", bio: "World Hip Hop Dance champion and choreographer" },
    { name: "Yuki Tanaka", styles: "Modern, Jazz, Tap", bio: "Trained at the Broadway Dance Center, 10+ years teaching" },
    { name: "Mia Santoro", styles: "Pilates, Salsa, Ballroom", bio: "Certified Pilates instructor and Latin dance specialist" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-pink-400 font-semibold mb-2 block">Instructors</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((inst: { name: string; styles: string; bio: string }, i: number) => (
            <motion.div key={inst.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-pink-200 to-rose-200 mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-pink-600">{inst.name.split(" ").map((n) => n[0]).join("")}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{inst.name}</h3>
              <p className="text-xs text-pink-500 font-medium mb-2">{inst.styles}</p>
              <p className="text-sm text-gray-500">{inst.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RegistrationPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.registrationPortal as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Choose Your Class";
  const subtitle = section?.subtitle as string ?? "Find your style and register in minutes";
  const classTypes = section?.classes as Array<{ name: string; level: string; schedule: string }> ?? [
    { name: "Ballet", level: "All Levels", schedule: "Mon/Wed/Fri" },
    { name: "Hip Hop", level: "Beginner to Advanced", schedule: "Mon/Wed" },
    { name: "Contemporary", level: "Intermediate+", schedule: "Tue/Thu" },
    { name: "Jazz", level: "All Levels", schedule: "Fri" },
    { name: "Tap", level: "Beginner to Advanced", schedule: "Mon/Wed" },
    { name: "Pilates", level: "All Levels", schedule: "Tue/Thu" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-pink-400 font-semibold mb-2 block">Registration</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {classTypes.map((c: { name: string; level: string; schedule: string }, i: number) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-pink-100 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={["M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3", "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15", "M13 10V3L4 14h7v7l9-11h-7z", "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"][i]} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-pink-500 mb-1">{c.level}</p>
              <p className="text-xs text-gray-400 mb-4">{c.schedule}</p>
              <a href="#" className="inline-block text-xs font-medium text-pink-500 hover:text-pink-600 bg-pink-50 hover:bg-pink-100 px-4 py-2 rounded-full transition-colors">Register →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DanceStudio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Schedule", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Instructors", href: "#" },
            { label: "Classes", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Register Now", href: "#" },
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get class schedules, performance announcements, and studio news delivered weekly.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Move with purpose and grace — every step tells a story.",
          groups: [
            { title: "Classes", links: ["Ballet", "Hip Hop", "Contemporary", "Jazz", "Tap"] },
            { title: "Resources", links: ["Schedule", "Gallery", "Instructors", "Tuition"] },
            { title: "Contact", links: ["(555) 234-5678", "hello@dancestudio.com", "456 Rhythm Ave", "Mon–Sat 7am–9pm"] },
          ],
          socials: ["Instagram", "TikTok", "YouTube"],
          copyright: "© 2026 DanceStudio. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ClassSchedule category={category.slug} variantId={variant.id} />
      <PerformanceGallery category={category.slug} variantId={variant.id} />
      <InstructorProfiles category={category.slug} variantId={variant.id} />
      <RegistrationPortal category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("music-arts", "dance", DanceStudio);
