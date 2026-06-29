import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import BoldArchetype from "~/components/templates/archetypes/Bold";

const gradients = ["from-violet-100 to-purple-50", "from-purple-100 to-violet-50", "from-violet-50 to-purple-100", "from-purple-50 to-violet-100", "from-violet-100 to-purple-100", "from-purple-100 to-violet-100"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Total language immersion";
  const headline = hero?.headline as string ?? "Live the";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Language.";
  const description = hero?.description as string ?? "Intensive immersion programs combining language study, homestay living, and cultural activities for rapid fluency gains.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Trips";
  const secondaryCta = hero?.secondaryCta as string ?? "View Homestays";
  const features = hero?.features as string[] ?? ["12 Destinations", "2\u201312 Week Programs", "CEFR B2 Guarantee"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-violet-50 via-white to-purple-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-violet-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-500">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 transition-all shadow-lg shadow-violet-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-violet-700 bg-violet-50 hover:bg-violet-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-100 via-purple-50 to-violet-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-violet-200 via-purple-100 to-violet-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    </svg>
                  </div>
                  <p className="text-violet-800 font-semibold text-sm">Full Immersion</p>
                  <p className="text-violet-600 text-xs mt-1">Live, learn, explore</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-violet-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-violet-600">B2</div>
                  <div className="text-[10px] text-violet-400">Guaranteed Level</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TripDestinations({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.tripDestinations as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Immersion Trips";
  const description = section?.description as string ?? "Choose your destination and transform your language skills";
  const items = section?.items as Array<{ country: string; city: string; desc: string; duration: string; level: string }> ?? [
    { country: "Spain", city: "Valencia", desc: "Intensive Spanish program with beachside homestay and Mediterranean lifestyle.", duration: "2\u20138 weeks", level: "All Levels" },
    { country: "France", city: "Nice", desc: "French immersion on the C\u00f4te d\u2019Azur with cooking classes and local excursions.", duration: "2\u20138 weeks", level: "Beginner+" },
    { country: "Japan", city: "Fukuoka", desc: "Japanese immersion in a vibrant coastal city with tea ceremony and martial arts.", duration: "4\u201312 weeks", level: "Intermediate" },
    { country: "Germany", city: "Freiburg", desc: "German immersion in the Black Forest with outdoor adventures and local traditions.", duration: "2\u20138 weeks", level: "All Levels" },
    { country: "Costa Rica", city: "Tamarindo", desc: "Spanish immersion on the Pacific coast with surfing, yoga, and eco-adventures.", duration: "2\u20136 weeks", level: "Beginner+" },
    { country: "South Korea", city: "Busan", desc: "Korean immersion in Korea\u2019s second city with K-culture and coastal explorations.", duration: "4\u201312 weeks", level: "All Levels" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Trips</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <motion.div key={t.country} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-4xl">{["\uD83C\uDDEA\uD83C\uDDF8", "\uD83C\uDDEB\uD83C\uDDF7", "\uD83C\uDDEF\uD83C\uDDF5", "\uD83C\uDDE9\uD83C\uDDEA", "\uD83C\uDDE8\uD83C\uDDF7", "\uD83C\uDDF0\uD83C\uDDF7"][i]!}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">{t.duration}</span>
                <span className="text-[11px] text-gray-400">{t.level}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{t.country}</h3>
              <p className="text-xs text-gray-400 mb-1">{t.city}</p>
              <p className="text-xs text-gray-500">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomestayProgram({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.homestayProgram as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Live Like a Local";
  const description = section?.description as string ?? "Experience authentic daily life with a carefully matched host family";
  const items = section?.items as Array<{ title: string; desc: string }> ?? [
    { title: "Private Room", desc: "Your own comfortable space in a carefully selected local home." },
    { title: "Daily Meals", desc: "Home-cooked breakfast and dinner included, dietary needs accommodated." },
    { title: "Language Practice", desc: "Daily conversation with native speakers accelerates your fluency naturally." },
    { title: "Cultural Immersion", desc: "Participate in family traditions, local festivals, and daily community life." },
    { title: "Local Support", desc: "Dedicated on-site coordinators available 24/7 for any assistance needed." },
    { title: "Airport Transfer", desc: "Stress-free arrival with pickup and drop-off included in your program." },
  ];
  const icons = ["M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", "M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7", "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9", "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z", "M12 19l9 2-9-18-9 18 9-2zm0 0v-8"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Homestay</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((h, i) => (
            <motion.div key={h.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center mb-3`}>
                <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icons[i] ?? icons[0]!} />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{h.title}</h3>
              <p className="text-xs text-gray-500">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ActivitySchedule({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.activitySchedule as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Weekly Activity Schedule";
  const description = section?.description as string ?? "Every day is a new adventure in immersion";
  const items = section?.items as Array<{ day: string; morning: string; afternoon: string; evening: string }> ?? [
    { day: "Monday", morning: "Language Class (9am\u201312pm)", afternoon: "City walking tour", evening: "Family dinner & conversation" },
    { day: "Tuesday", morning: "Language Class (9am\u201312pm)", afternoon: "Cooking workshop", evening: "Film night with locals" },
    { day: "Wednesday", morning: "Language Class (9am\u201312pm)", afternoon: "Museum visit", evening: "Free time" },
    { day: "Thursday", morning: "Language Class (9am\u201312pm)", afternoon: "Sports & recreation", evening: "Cultural exchange event" },
    { day: "Friday", morning: "Language Class (9am\u201312pm)", afternoon: "Weekend trip briefing", evening: "Group dinner out" },
    { day: "Saturday", morning: "Excursion: day trip", afternoon: "Excursion continues", evening: "Free time" },
    { day: "Sunday", morning: "Free time / rest", afternoon: "Family activities", evening: "Weekly reflection" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Activities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">View Sample &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {items.map((d, i) => (
            <motion.div key={d.day} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-4 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <h3 className="text-xs font-semibold text-violet-600 text-center mb-3">{d.day}</h3>
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-[11px] font-medium text-gray-700">{d.morning}</p>
                </div>
                <div className="text-center border-t border-gray-50 pt-2">
                  <p className="text-[11px] text-gray-500">{d.afternoon}</p>
                </div>
                <div className="text-center border-t border-gray-50 pt-2">
                  <p className="text-[11px] text-gray-400">{d.evening}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressDashboard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.progressDashboard as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your Immersion Dashboard";
  const description = section?.description as string ?? "Track progress, activities, and program milestones in real time";
  const items = section?.items as Array<{ label: string; value: string; change: string }> ?? [
    { label: "Hours of Language Instruction", value: "120+", change: "per 4-week program" },
    { label: "CEFR Level Gained", value: "+1.5", change: "average per 4 weeks" },
    { label: "Cultural Activities", value: "50+", change: "included per program" },
    { label: "Countries Available", value: "12", change: "across 4 continents" },
  ];
  const gradientClasses = ["from-violet-500 to-purple-600", "from-purple-500 to-violet-600", "from-violet-400 to-purple-500", "from-purple-400 to-violet-500"];
  const icons = ["M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", "M21 12a9 9 0 11-18 0 9 9 0 0118 0z", "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-violet-500 font-semibold mb-2 block">Dashboard</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-violet-100 transition-colors">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientClasses[i % gradientClasses.length]} flex items-center justify-center mb-3`}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icons[i] ?? icons[0]!} />
                </svg>
              </div>
              <p className="text-3xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              <p className="text-[11px] text-violet-500/70 mt-0.5">{s.change}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ImmersionProgram({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Trips", href: "#" },
            { label: "Homestay", href: "#" },
            { label: "Activities", href: "#" },
            { label: "Dashboard", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Take the Leap",
          subtitle: "Weekly inspiration, destination guides, and program updates for aspiring immersers.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Transforming language learners through total immersion since 2016.",
          groups: [
            { title: "Programs", links: ["Destinations", "Homestay", "Schedule", "Pricing"] },
            { title: "Support", links: ["Safety", "Visa Help", "Insurance", "FAQ"] },
            { title: "Connect", links: ["Instagram", "YouTube", "TikTok", "Blog"] },
          ],
          socials: ["Instagram", "YouTube", "TikTok"],
          copyright: "\u00a9 2026 ImmerseGlobal. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <TripDestinations category={category.slug} variantId={variant.id} />
      <HomestayProgram category={category.slug} variantId={variant.id} />
      <ActivitySchedule category={category.slug} variantId={variant.id} />
      <ProgressDashboard category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("language", "immersion", ImmersionProgram);
