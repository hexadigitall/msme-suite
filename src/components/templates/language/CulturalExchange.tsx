import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

const gradients = ["from-teal-100 to-emerald-50", "from-emerald-100 to-teal-50", "from-teal-50 to-emerald-100", "from-emerald-50 to-teal-100", "from-teal-100 to-emerald-100", "from-emerald-100 to-teal-100"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Explore the world through exchange";
  const headline = hero?.headline as string ?? "Go Further.";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Come Back Changed.";
  const description = hero?.description as string ?? "Life-changing cultural exchange programs with carefully selected host families, immersive language learning, and global destinations.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Destinations";
  const secondaryCta = hero?.secondaryCta as string ?? "How It Works";
  const features = hero?.features as string[] ?? ["15+ Countries", "5,000+ Alumni", "98% Recommend"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-teal-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-teal-600">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-teal-600 hover:bg-teal-500 transition-all shadow-lg shadow-teal-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-teal-100 via-emerald-50 to-teal-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-teal-200 via-emerald-100 to-teal-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-teal-800 font-semibold text-sm">Global Community</p>
                  <p className="text-teal-600 text-xs mt-1">15+ countries to explore</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-teal-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-teal-600">5K</div>
                  <div className="text-[10px] text-teal-400">Alumni Worldwide</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProgramDestinations({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.programDestinations as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Where Will You Go?";
  const description = section?.description as string ?? "Choose from 15+ countries across four continents";
  const items = section?.items as Array<{ country: string; city: string; desc: string; duration: string }> ?? [
    { country: "Spain", city: "Madrid, Barcelona", desc: "Rich culture, flamenco, and world-class cuisine in a vibrant Mediterranean setting.", duration: "3\u201312 months" },
    { country: "France", city: "Paris, Lyon", desc: "Art, fashion, and gastronomy in the heart of Europe\u2019s most romantic country.", duration: "3\u201312 months" },
    { country: "Japan", city: "Tokyo, Kyoto", desc: "Ancient temples meet cutting-edge technology in a uniquely fascinating culture.", duration: "6\u201312 months" },
    { country: "Germany", city: "Berlin, Munich", desc: "History, innovation, and efficiency in the heart of modern Europe.", duration: "3\u201312 months" },
    { country: "Costa Rica", city: "San Jos\u00e9", desc: "Pura vida awaits with rainforests, beaches, and warm hospitality.", duration: "3\u20136 months" },
    { country: "South Korea", city: "Seoul, Busan", desc: "K-pop, technology, and tradition blend in this dynamic East Asian hub.", duration: "6\u201312 months" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-teal-500 font-semibold mb-2 block">Destinations</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((d, i) => (
            <motion.div key={d.country} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-teal-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-4xl">{["\uD83C\uDDEA\uD83C\uDDF8", "\uD83C\uDDEB\uD83C\uDDF7", "\uD83C\uDDEF\uD83C\uDDF5", "\uD83C\uDDE9\uD83C\uDDEA", "\uD83C\uDDE8\uD83C\uDDF7", "\uD83C\uDDF0\uD83C\uDDF7"][i]!}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{d.duration}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{d.country}</h3>
              <p className="text-xs text-gray-400 mb-1">{d.city}</p>
              <p className="text-xs text-gray-500">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HostFamilies({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.hostFamilies as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your Home Away From Home";
  const description = section?.description as string ?? "Carefully vetted host families ready to welcome you";
  const items = section?.items as Array<{ name: string; location: string; members: string; desc: string }> ?? [
    { name: "The Garc\u00eda Family", location: "Madrid, Spain", members: "4 members", desc: "Warm bilingual family with two children who loves hosting international students." },
    { name: "The Dupont Family", location: "Lyon, France", members: "3 members", desc: "Food-loving couple with one teenager, passionate about sharing French culture." },
    { name: "The Tanaka Family", location: "Kyoto, Japan", members: "5 members", desc: "Multi-generational family offering an authentic Japanese home experience." },
    { name: "The Schmidt Family", location: "Munich, Germany", members: "4 members", desc: "Active outdoorsy family who enjoys hiking, biking, and Bavarian traditions." },
    { name: "The Rodr\u00edguez Family", location: "San Jos\u00e9, Costa Rica", members: "4 members", desc: "Nature-loving family living near the rainforest with a beautiful garden." },
    { name: "The Kim Family", location: "Seoul, South Korea", members: "3 members", desc: "Modern Korean family excited to share K-culture and traditional cuisine." },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-teal-500 font-semibold mb-2 block">Host Families</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">Become a Host &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-teal-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-sm font-bold text-teal-700/40 text-center px-4">{f.location}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{f.members}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{f.name}</h3>
              <p className="text-xs text-gray-400 mb-1">{f.location}</p>
              <p className="text-xs text-gray-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AlumniStories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.alumniStories as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Stories From the Road";
  const description = section?.description as string ?? "Real experiences from our global alumni community";
  const items = section?.items as Array<{ name: string; program: string; quote: string }> ?? [
    { name: "Emma Larson", program: "Spain, 6 months", quote: "Living with the Garc\u00eda family in Madrid completely transformed my Spanish and my outlook on life." },
    { name: "Lucas Moreau", program: "Japan, 12 months", quote: "My year in Kyoto was the most formative experience of my life. I gained a second family." },
    { name: "Aisha Patel", program: "Costa Rica, 3 months", quote: "Three months of pura vida taught me more about happiness than a lifetime in a classroom." },
    { name: "Oliver Schmidt", program: "Germany, 6 months", quote: "Living in Berlin helped me discover my independence and fluency in German." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-teal-500 font-semibold mb-2 block">Alumni</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((a, i) => (
            <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-teal-100 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-100 to-emerald-50 flex items-center justify-center text-lg font-bold text-teal-700 flex-shrink-0">{a.name.split(" ")[1]?.[0] ?? "?"}</div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">{a.name}</h3>
                    <span className="text-[11px] font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{a.program}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic leading-relaxed">{"\u201c"}{a.quote}{"\u201d"}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationGuide({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.applicationGuide as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "How to Apply";
  const description = section?.description as string ?? "Your journey starts with a few simple steps";
  const steps = section?.steps as Array<{ step: string; title: string; desc: string }> ?? [
    { step: "01", title: "Choose Your Destination", desc: "Browse our programs and select the country and duration that fits your goals." },
    { step: "02", title: "Submit Application", desc: "Complete our online application with personal details, motivation letter, and references." },
    { step: "03", title: "Interview & Match", desc: "Virtual interview with our team and matching with a carefully selected host family." },
    { step: "04", title: "Pre-Departure Prep", desc: "Cultural orientation, language resources, travel arrangements, and visa support." },
    { step: "05", title: "Go! Live Your Exchange", desc: "Arrive in your host country, meet your family, and begin your transformative journey." },
    { step: "06", title: "Return & Reflect", desc: "Re-entry support, alumni network access, and opportunities to share your story." },
  ];
  const cta = section?.cta as string ?? "Start Application";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-teal-500 font-semibold mb-2 block">Application</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-teal-100 transition-colors">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-sm font-bold text-teal-700 mb-3">{s.step}</div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{s.title}</h3>
              <p className="text-xs text-gray-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-teal-600 hover:bg-teal-500 transition-all shadow-lg shadow-teal-600/25">{cta}</a>
        </div>
      </div>
    </section>
  );
}

export default function CulturalExchange({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Destinations", href: "#" },
            { label: "Host Families", href: "#" },
            { label: "Alumni", href: "#" },
            { label: "Apply", href: "#" },
          ],
          cta: { label: "Start Your Journey", href: "#" },
        },
        newsletter: {
          title: "Adventure Awaits",
          subtitle: "Monthly stories, destination guides, and program updates for aspiring exchange students.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Transforming lives through cultural exchange since 2008.",
          groups: [
            { title: "Programs", links: ["Destinations", "Host Families", "Alumni", "FAQ"] },
            { title: "Support", links: ["Safety", "Insurance", "Visa Help", "Contact"] },
            { title: "Connect", links: ["Instagram", "YouTube", "Facebook", "TikTok"] },
          ],
          socials: ["Instagram", "YouTube", "TikTok"],
          copyright: "\u00a9 2026 GlobalExchange. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ProgramDestinations category={category.slug} variantId={variant.id} />
      <HostFamilies category={category.slug} variantId={variant.id} />
      <AlumniStories category={category.slug} variantId={variant.id} />
      <ApplicationGuide category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("language", "cultural-exchange", CulturalExchange);
