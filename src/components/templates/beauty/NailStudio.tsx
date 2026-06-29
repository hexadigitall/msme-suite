import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import SplitArchetype from "~/components/templates/archetypes/Split";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Nail Art";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Reimagined";
  const description = hero?.description as string ?? "Creative nail art, flawless manicures, and the season\u2019s hottest colors.";
  const primaryCta = hero?.primaryCta as string ?? "Book Manicure";
  const secondaryCta = hero?.secondaryCta as string ?? "View Gallery";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-pink-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-pink-400">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-300 hover:to-rose-300 transition-all shadow-lg shadow-pink-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-pink-500 border border-pink-200 hover:border-pink-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-pink-100 via-rose-50 to-pink-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-pink-200 via-rose-100 to-pink-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">💅</div>
                  <p className="text-pink-700 font-medium">Nail Studio</p>
                  <p className="text-pink-500 text-xs mt-1">art · care · color</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-pink-100 to-rose-50", "from-rose-100 to-pink-50", "from-pink-50 to-rose-100", "from-rose-50 to-pink-100", "from-pink-200 to-rose-50", "from-rose-200 to-pink-50"];

function NailArtGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.nailArtGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Nail Art Gallery";
  const description = section?.description as string ?? "Inspiration for your next look";
  const items = section?.items as Array<{ name: string }> ?? [
    { name: "Floral Designs" },
    { name: "French Tips" },
    { name: "Geometric Art" },
    { name: "Gradient Ombre" },
    { name: "Crystal Embellished" },
    { name: "Minimal Lines" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Gallery</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((n, i) => (
            <motion.div key={n.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-2 relative overflow-hidden flex items-center justify-center`}>
                <span className="text-4xl">{["🌸", "🤍", "◈", "🌈", "💎", "\u2014"][i]!}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{n.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ColorSwatches() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Color Collection</span>
          <h2 className="text-3xl font-bold text-gray-900">Choose Your Color</h2>
          <p className="text-gray-500 text-sm mt-2">Season's trending shades</p>
        </motion.div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {[
            { name: "Rose Petal", gradient: "from-pink-300 to-pink-400" },
            { name: "Coral Dream", gradient: "from-rose-300 to-rose-400" },
            { name: "Lavender Mist", gradient: "from-purple-300 to-purple-400" },
            { name: "Ocean Wave", gradient: "from-cyan-300 to-blue-400" },
            { name: "Golden Hour", gradient: "from-amber-300 to-yellow-400" },
            { name: "Crimson Love", gradient: "from-red-400 to-rose-500" },
            { name: "Mint Fresh", gradient: "from-emerald-300 to-teal-400" },
            { name: "Berry Bliss", gradient: "from-fuchsia-300 to-pink-400" },
          ].map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04, ease }} whileHover={{ y: -4, scale: 1.05 }}>
              <div className={`w-full aspect-square rounded-full bg-gradient-to-br ${s.gradient} shadow-lg`} />
              <p className="text-[10px] text-gray-500 text-center mt-1.5">{s.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Menu";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Classic Manicure", price: "$30", desc: "Nail shaping, cuticle care, and polish." },
    { name: "Gel Manicure", price: "$45", desc: "Long-lasting gel polish with any color." },
    { name: "Pedicure", price: "$40", desc: "Full foot care with scrub and massage." },
    { name: "Nail Art", price: "$15+", desc: "Custom designs, gems, and hand-painted art." },
    { name: "Acrylic Set", price: "$55", desc: "Full acrylic set with custom shaping." },
    { name: "Dip Powder", price: "$50", desc: "Durable dip powder application." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Services</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} p-6 border border-gray-100 cursor-pointer`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <span className="text-xs font-medium text-pink-500">{s.price}</span>
              </div>
              <p className="text-xs text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MembershipPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.membershipPlans as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Nail Lovers Club";
  const description = section?.description as string ?? "Always have perfect nails";
  const items = section?.items as Array<{ name: string; price: string; features: string[] }> ?? [
    { name: "Glossy", price: "$30/mo", features: ["1 manicure/month", "10% off extra services", "Free color change"] },
    { name: "Shine", price: "$55/mo", features: ["2 manicures/month", "1 pedicure/month", "15% off extra services", "Free nail art add-on"] },
    { name: "Diamond", price: "$80/mo", features: ["Unlimited manicures", "2 pedicures/month", "20% off all services", "Free nail art", "Priority booking"] },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Membership</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-white p-6 border border-gray-100 ${i === 1 ? "ring-2 ring-pink-300 shadow-lg" : ""}`}>
              {i === 1 && <span className="text-[10px] font-semibold tracking-widest uppercase text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-full mb-3 inline-block">Popular</span>}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-2xl font-bold text-pink-400 mb-4">{p.price}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-pink-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center w-full px-6 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-300 hover:to-rose-300 transition-all">Join Now</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function NailStudio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Gallery", href: "#" },
            { label: "Colors", href: "#" },
            { label: "Services", href: "#" },
            { label: "Membership", href: "#" },
          ],
        },
        newsletter: {
          title: "Nail Inspiration Weekly",
          subtitle: "New designs, color trends, and member-exclusive offers.",
          placeholder: "Your email",
        },
        footer: {
          description: "Creative nail art and care.",
          groups: [
            { title: "Services", links: ["Manicure", "Pedicure", "Nail Art", "Gel"] },
            { title: "Gallery", links: ["Designs", "Colors", "Trends", "Inspo"] },
            { title: "Info", links: ["About", "Pricing", "FAQ", "Contact"] },
          ],
          socials: ["Instagram", "Pinterest", "TikTok"],
          copyright: "\u00a9 2026 NailStudio. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <NailArtGallery category={category.slug} variantId={variant.id} />
      <ColorSwatches />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <MembershipPlans category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("beauty", "nails", NailStudio);
