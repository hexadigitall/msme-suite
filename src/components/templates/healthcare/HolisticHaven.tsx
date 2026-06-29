import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import SplitArchetype from "~/components/templates/archetypes/Split";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = (content?.hero as {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    features?: string[];
  }) ?? {
    badge: "Mind — Body — Spirit",
    headline: "Find Your Natural Balance",
    description: "Holistic wellness rooted in ancient wisdom and modern science. Nurture your whole self — mind, body, and spirit.",
    primaryCta: "Explore Services",
    secondaryCta: "Meet Practitioners",
    features: ["15+ Modalities", "Holistic Approach", "Certified Practitioners"],
  };
  const words = hero.headline.split(" ");
  const h1 = words.slice(0, 2).join(" ") || "Find Your";
  const h2 = words.slice(2).join(" ") || "Natural Balance";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-emerald-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {hero.badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="italic text-emerald-600">{h2}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{hero.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/25">{hero.primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors">{hero.secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {hero.features?.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-green-100 to-emerald-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-emerald-800 font-semibold text-sm">Whole-Body Wellness</p>
                  <p className="text-emerald-600 text-xs mt-1">Nurture your true nature</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-20 h-20 rounded-2xl bg-white shadow-lg border border-emerald-100 flex items-center justify-center">
                <span className="text-2xl">🌿</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceIcons: Record<string, string> = {
  "Acupuncture": "M13 10V3L4 14h7v7l9-11h-7z",
  "Massage Therapy": "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  "Herbal Medicine": "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
  "Yoga & Meditation": "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "Nutritional Counseling": "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  "Energy Healing": "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
};

function ServicesMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const servicesMenu = (content?.servicesMenu as {
    heading: string;
    subtitle: string;
    services: { name: string; desc: string }[];
  }) ?? {
    heading: "Holistic Services",
    subtitle: "Ancient wisdom meets modern wellness",
    services: [
      { name: "Acupuncture", desc: "Ancient Chinese healing through precise meridian stimulation" },
      { name: "Massage Therapy", desc: "Therapeutic touch to release tension and restore flow" },
      { name: "Herbal Medicine", desc: "Plant-based remedies tailored to your constitution" },
      { name: "Yoga & Meditation", desc: "Mindful movement and stillness for inner harmony" },
      { name: "Nutritional Counseling", desc: "Whole-food based guidance for optimal vitality" },
      { name: "Energy Healing", desc: "Reiki and subtle energy work to balance your field" },
    ],
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Our Offerings</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{servicesMenu.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{servicesMenu.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {servicesMenu.services.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 hover:border-emerald-200 transition-colors">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={serviceIcons[s.name] ?? serviceIcons["Massage Therapy"]} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const practitionerGradients = [
  "from-emerald-100 to-green-50",
  "from-green-100 to-emerald-50",
  "from-emerald-50 to-teal-100",
];

function PractitionersBio({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const practitionersBio = (content?.practitionersBio as {
    heading: string;
    subtitle: string;
    practitioners: { name: string; role: string; bio: string }[];
  }) ?? {
    heading: "Meet Your Practitioners",
    subtitle: "Certified, compassionate, and deeply knowledgeable",
    practitioners: [
      { name: "Anika Patel", role: "Licensed Acupuncturist", bio: "15 years of experience in traditional Chinese medicine" },
      { name: "James Rivera", role: "Massage Therapist", bio: "Specializing in deep tissue and myofascial release" },
      { name: "Luna Kim", role: "Herbalist & Nutritionist", bio: "Certified clinical herbalist with a focus on gut health" },
    ],
  };
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{practitionersBio.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{practitionersBio.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Meet All →</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {practitionersBio.practitioners.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <div className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${practitionerGradients[i % practitionerGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-4xl text-emerald-700/30 font-bold">{p.name[0]}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-emerald-600 font-medium">{p.role}</p>
              <p className="text-sm text-gray-500 mt-2">{p.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkshopCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const workshopCalendar = (content?.workshopCalendar as {
    heading: string;
    subtitle: string;
    workshops: { name: string; date: string; time: string; spots: string }[];
  }) ?? {
    heading: "Workshops & Events",
    subtitle: "Deepen your practice with our community",
    workshops: [
      { name: "Full Moon Meditation", date: "Jul 15", time: "7:00 PM", spots: "12 left" },
      { name: "Herbal Remedies for Stress", date: "Jul 20", time: "10:00 AM", spots: "8 left" },
      { name: "Yoga for Beginners", date: "Jul 22", time: "9:00 AM", spots: "20 left" },
      { name: "Nutrition & Gut Health", date: "Jul 28", time: "2:00 PM", spots: "15 left" },
      { name: "Reiki Level 1 Training", date: "Aug 5", time: "10:00 AM", spots: "6 left" },
      { name: "Sound Bath Healing", date: "Aug 10", time: "6:30 PM", spots: "10 left" },
    ],
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Upcoming</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{workshopCalendar.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{workshopCalendar.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Full Calendar →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {workshopCalendar.workshops.map((w, i) => (
            <motion.div key={w.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl border border-gray-100 hover:border-emerald-100 bg-white transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{w.date}</span>
                <span className="text-[11px] text-gray-400">{w.spots}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{w.name}</h3>
              <p className="text-xs text-gray-500">{w.time}</p>
              <a href="#" className="mt-3 inline-block text-xs font-medium text-emerald-600 hover:text-emerald-700">Reserve Spot →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const blogGradients = [
  "from-emerald-100 to-green-50",
  "from-green-100 to-teal-50",
  "from-emerald-50 to-green-100",
];

function WellnessBlog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const wellnessBlog = (content?.wellnessBlog as {
    heading: string;
    subtitle: string;
    posts: { title: string; date: string; read: string }[];
  }) ?? {
    heading: "Articles & Insights",
    subtitle: "Wisdom for your wellness journey",
    posts: [
      { title: "The Healing Power of Adaptogenic Herbs", date: "Jun 20", read: "5 min" },
      { title: "5 Morning Rituals for Balanced Energy", date: "Jun 15", read: "4 min" },
      { title: "Understanding Your Dosha: A Beginner's Guide", date: "Jun 10", read: "7 min" },
    ],
  };
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Wellness Blog</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{wellnessBlog.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{wellnessBlog.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Read All →</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wellnessBlog.posts.map((p, i) => (
            <motion.a key={p.title} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group block">
              <div className={`aspect-[16/9] rounded-2xl bg-gradient-to-br ${blogGradients[i % blogGradients.length]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.02] to-transparent" />
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                <span>{p.date}</span>
                <span className="w-px h-3 bg-gray-300" />
                <span>{p.read}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">{p.title}</h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HolisticHaven({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Practitioners", href: "#" },
            { label: "Workshops", href: "#" },
            { label: "Blog", href: "#" },
          ],
          cta: { label: "Book a Session", href: "#" },
        },
        newsletter: {
          title: "Nourish Your Inbox",
          subtitle: "Weekly holistic wellness tips, workshop updates, and seasonal healing wisdom.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Nurturing mind, body, and spirit since 2012.",
          groups: [
            { title: "Services", links: ["Acupuncture", "Massage", "Herbal Medicine", "Yoga"] },
            { title: "Community", links: ["Workshops", "Blog", "Newsletter", "Gift Cards"] },
            { title: "Visit", links: ["(555) 345-6789", "hello@holistichaven.com", "789 Harmony St", "Mon–Sat 9am–7pm"] },
          ],
          socials: ["Instagram", "Facebook", "YouTube"],
          copyright: "© 2026 HolisticHaven. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServicesMenu category={category.slug} variantId={variant.id} />
      <PractitionersBio category={category.slug} variantId={variant.id} />
      <WorkshopCalendar category={category.slug} variantId={variant.id} />
      <WellnessBlog category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("healthcare", "holistic", HolisticHaven);
