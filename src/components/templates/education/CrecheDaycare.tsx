import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const accent = "#fbbf24";
const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Now Enrolling · Ages 0–5";
  const headline = hero?.headline as string ?? "Nurture Their First Steps";
  const [h1, ...hRest] = headline.split(" ");
  const h2 = hRest.join(" ");
  const description = hero?.description as string ?? "A warm, loving environment where your little one grows, learns, and thrives. Every moment is a chance to discover.";
  const primaryCta = hero?.primaryCta as string ?? "Take a Tour";
  const secondaryCta = hero?.secondaryCta as string ?? "Our Programs";
  const features = (hero?.features as string[]) ?? ["Licensed Care", "CPR Certified", "Nut-Free"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-amber-50 via-yellow-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-yellow-200/40 via-amber-100/20 to-transparent" />
      <div className="absolute top-20 right-20 w-24 h-24 rounded-full bg-yellow-200/40 animate-pulse" />
      <div className="absolute bottom-32 left-20 w-16 h-16 rounded-full bg-orange-200/30 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-amber-700 bg-amber-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">{h2}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-600 border border-amber-200 hover:border-amber-300 transition-all">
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
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-yellow-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">🧸</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-orange-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🌈</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-yellow-200 via-amber-100 to-orange-200 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-yellow-300 via-amber-200 to-orange-300 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌸</div>
                  <p className="text-amber-800 font-medium text-sm">Where Little Minds Blossom</p>
                  <p className="text-amber-600 text-xs mt-1">Every day is a new adventure</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DailyReports({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const dailyReports = content?.dailyReports as Record<string, unknown> | undefined;
  const heading = dailyReports?.heading as string ?? "Today's Little Achievers";
  const reports = (dailyReports?.items as Array<{ child: string; age: string; mood: string; activities: string; meal: string; nap: string; gradient: string }>) ?? [
    { child: "Emma", age: "2 yrs", mood: "Happy", activities: "Finger painting, story time", meal: "Ate all lunch", nap: "1:30–3:00pm", gradient: "from-yellow-100 to-amber-50" },
    { child: "Liam", age: "3 yrs", mood: "Curious", activities: "Building blocks, nature walk", meal: "Most of lunch", nap: "1:00–2:45pm", gradient: "from-amber-100 to-orange-50" },
    { child: "Sophia", age: "1 yr", mood: "Playful", activities: "Sensory play, bubbles", meal: "Ate well", nap: "12:45–2:30pm", gradient: "from-yellow-100 to-orange-50" },
    { child: "Noah", age: "4 yrs", mood: "Energetic", activities: "Dance party, puzzle time", meal: "Ate all lunch", nap: "1:15–3:00pm", gradient: "from-amber-100 to-yellow-50" },
    { child: "Ava", age: "2 yrs", mood: "Focused", activities: "Water play, drawing", meal: "Most of snack", nap: "1:00–2:15pm", gradient: "from-orange-100 to-amber-50" },
    { child: "Mason", age: "3 yrs", mood: "Silly", activities: "Dress-up, music time", meal: "Ate well", nap: "12:30–2:00pm", gradient: "from-yellow-100 to-amber-50" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Daily Reports</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">View All Reports &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {reports.map((r, i) => (
            <motion.div key={r.child} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${r.gradient} p-5 flex flex-col justify-between relative overflow-hidden`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">{r.child}</h3>
                    <p className="text-xs text-gray-500">{r.age}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-amber-700">{r.mood}</span>
                </div>
                <div className="space-y-1 text-[11px] text-gray-600">
                  <p><span className="font-medium">Activities:</span> {r.activities}</p>
                  <p><span className="font-medium">Meal:</span> {r.meal}</p>
                  <p><span className="font-medium">Nap:</span> {r.nap}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const photoGallery = content?.photoGallery as Record<string, unknown> | undefined;
  const heading = photoGallery?.heading as string ?? "A Day at Little Sprouts";
  const photos = (photoGallery?.items as Array<{ emoji: string; label: string; gradient: string }>) ?? [
    { emoji: "🎨", label: "Art Time", gradient: "from-yellow-100 to-amber-50" },
    { emoji: "🌳", label: "Outdoor Play", gradient: "from-amber-100 to-orange-50" },
    { emoji: "📚", label: "Story Circle", gradient: "from-yellow-100 to-orange-50" },
    { emoji: "🧩", label: "Puzzle Fun", gradient: "from-amber-100 to-yellow-50" },
    { emoji: "🎵", label: "Music & Dance", gradient: "from-orange-100 to-amber-50" },
    { emoji: "🛏️", label: "Nap Time", gradient: "from-yellow-100 to-amber-50" },
    { emoji: "🍎", label: "Snack Break", gradient: "from-amber-100 to-orange-50" },
    { emoji: "🧪", label: "Sensory Play", gradient: "from-yellow-100 to-orange-50" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Gallery</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">View All Photos &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((p, i) => (
            <motion.div key={p.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`aspect-square rounded-xl bg-gradient-to-br ${p.gradient} flex flex-col items-center justify-center cursor-pointer`}>
              <span className="text-3xl mb-1">{p.emoji}</span>
              <span className="text-xs font-medium text-gray-600">{p.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnrollmentForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const enrollmentForm = content?.enrollmentForm as Record<string, unknown> | undefined;
  const heading = enrollmentForm?.heading as string ?? "Start Your Journey";
  const description = enrollmentForm?.description as string ?? "Give your child the best start. Fill out the form and we'll get back to you within 24 hours to schedule a tour.";
  const programOptions = (enrollmentForm?.programOptions as string[]) ?? ["Program of Interest", "Infant (0–12 months)", "Toddler (1–2 years)", "Preschool (3–4 years)", "Pre-K (4–5 years)"];
  const buttonText = enrollmentForm?.buttonText as string ?? "Submit Enrollment Inquiry";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Enrollment</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{description}</p>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Parent's Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300/30 focus:border-amber-300 transition-all" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300/30 focus:border-amber-300 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300/30 focus:border-amber-300 transition-all" />
                <input type="text" placeholder="Child's Age" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300/30 focus:border-amber-300 transition-all" />
              </div>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-300/30 focus:border-amber-300 transition-all">
                {programOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
              <button className="w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>{buttonText}</button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-200/30 via-transparent to-transparent" />
              <div className="text-center relative">
                <span className="text-7xl mb-4 block">🏫</span>
                <p className="text-amber-800 font-semibold">Come Visit Us!</p>
                <p className="text-amber-600 text-sm mt-1">Schedule your tour today</p>
                <div className="flex items-center justify-center gap-6 mt-6 text-xs text-amber-700">
                  <span>✨ Licensed</span>
                  <span>✨ Insured</span>
                  <span>✨ Loving</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ParentResources({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const parentResources = content?.parentResources as Record<string, unknown> | undefined;
  const heading = parentResources?.heading as string ?? "Support for Families";
  const subtitle = parentResources?.subtitle as string ?? "Tools and guides to support your child's early learning journey.";
  const resources = (parentResources?.items as Array<{ title: string; desc: string; icon: string }>) ?? [
    { title: "Getting Started Guide", desc: "Everything you need to know for a smooth first week.", icon: "📋" },
    { title: "Daily Schedule", desc: "Our daily rhythm — naps, meals, learning, and play.", icon: "⏰" },
    { title: "Nutrition Menu", desc: "Weekly meal plans with allergy-friendly options.", icon: "🥗" },
    { title: "Milestone Tracker", desc: "Track your child's developmental milestones.", icon: "📈" },
    { title: "Parent Handbook", desc: "Policies, procedures, and everything in between.", icon: "📖" },
    { title: "Community Events", desc: "Family picnics, workshops, and celebration days.", icon: "🎉" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-3 block">Parent Resources</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {resources.map((r, i) => (
            <motion.a key={r.title} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group block p-6 rounded-2xl bg-white border border-gray-100 hover:border-amber-200 hover:shadow-sm transition-all">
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

export default function CrecheDaycare({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Programs", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Enroll", href: "#" },
            { label: "Parents", href: "#" },
          ],
          cta: { label: "Schedule a Visit", href: "#" },
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get parenting tips, milestone guides, and center updates straight to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Where little minds blossom. Serving families with loving care since 2015.",
          groups: [
            { title: "Programs", links: ["Infant Care", "Toddler", "Preschool", "Pre-K"] },
            { title: "Families", links: ["Parent Resources", "Daily Reports", "Enrollment", "Tuition"] },
            { title: "Connect", links: ["Contact Us", "Schedule a Tour", "Careers", "Blog"] },
          ],
          socials: ["Instagram", "Facebook", "Pinterest"],
          copyright: "© 2026 Little Sprouts. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <DailyReports category={category.slug} variantId={variant.id} />
      <PhotoGallery category={category.slug} variantId={variant.id} />
      <EnrollmentForm category={category.slug} variantId={variant.id} />
      <ParentResources category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("education", "creche", CrecheDaycare);
