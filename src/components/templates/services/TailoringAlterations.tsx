import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#6366f1";
const accentBg = "rgba(99, 102, 241, 0.1)";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Custom Tailoring & Alterations";
  const headline = hero?.headline as string ?? "Perfect Fit. Every Time.";
  const description = hero?.description as string ?? "Expert tailoring, alterations, and custom garments crafted to your exact measurements.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Fitting";
  const secondaryCta = hero?.secondaryCta as string ?? "View Services";
  const features = hero?.features as string[] ?? ["Custom Fit Guarantee", "Premium Fabrics", "Expert Stitchers"];
  const titleParts = headline.split(" ");
  const firstPart = titleParts.slice(0, 2).join(" ");
  const lastPart = titleParts.slice(2).join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-indigo-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold mb-6" style={{ color: accent }}>
              <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.9] mb-4">
              {firstPart}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">{lastPart}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-8 mt-10 text-sm text-gray-400">
              {features.map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <svg className="w-4 h-4" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-white to-purple-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-indigo-200 via-indigo-50 to-purple-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-indigo-300 via-indigo-200 to-purple-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                    </svg>
                  </div>
                  <p className="text-indigo-800 font-medium text-sm">Expert Tailoring</p>
                  <p className="text-indigo-600 text-xs mt-1">Perfect Fit Guaranteed</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>FIT</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const defaultServiceCatalog = [
  { name: "Alterations", desc: "Hemming, taking in, letting out, and more", price: "From $25", icon: "M4 6h16M4 12h16M4 18h16" },
  { name: "Custom Suits", desc: "Bespoke suits tailored to your exact measurements", price: "From $450", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
  { name: "Dresses & Gowns", desc: "Custom evening wear, bridal, and formal dresses", price: "From $350", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" },
  { name: "Shirts & Blouses", desc: "Custom-fitted shirts with your choice of fabric", price: "From $85", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { name: "Trousers & Skirts", desc: "Perfect-length trousers and fitted skirts", price: "From $65", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { name: "Repairs & Restoration", desc: "Zipper fixes, patching, and garment restoration", price: "From $20", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
];

function ServiceCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceCatalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Services";
  const description = section?.description as string ?? "From simple alterations to bespoke creations";
  const rawServices = section?.services as Array<{ name: string; description: string; price: string }> | undefined;
  const serviceCatalog = rawServices?.map(s => ({
    name: s.name,
    desc: s.description,
    price: s.price,
    icon: defaultServiceCatalog.find(d => d.name === s.name)?.icon ?? "",
  })) ?? defaultServiceCatalog;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>See All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {serviceCatalog.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: accentBg }}>
                <svg className="w-6 h-6" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{s.desc}</p>
              <span className="text-sm font-semibold" style={{ color: accent }}>{s.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultFabricOptions = [
  { name: "Italian Wool", desc: "Premium suiting from Biella", gradient: "from-indigo-100 to-purple-100" },
  { name: "Egyptian Cotton", desc: "Luxurious 1000-thread count", gradient: "from-indigo-50 to-purple-50" },
  { name: "Silk", desc: "Pure mulberry silk for evening wear", gradient: "from-purple-100 to-fuchsia-100" },
  { name: "Linen", desc: "Lightweight Belgian linen", gradient: "from-indigo-50 to-blue-50" },
  { name: "Cashmere", desc: "Fine Mongolian cashmere", gradient: "from-purple-50 to-indigo-100" },
  { name: "Cotton Blends", desc: "Versatile everyday fabrics", gradient: "from-indigo-100 to-blue-100" },
];

function FabricOptions({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.fabricOptions as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Premium Fabric Selection";
  const description = section?.description as string ?? "Choose from the finest materials sourced worldwide";
  const rawFabrics = section?.fabrics as Array<{ name: string; description: string }> | undefined;
  const fabricOptions = rawFabrics?.map(f => ({
    name: f.name,
    desc: f.description,
    gradient: defaultFabricOptions.find(d => d.name === f.name)?.gradient ?? "from-indigo-100 to-purple-100",
  })) ?? defaultFabricOptions;
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Fabrics</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {fabricOptions.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-6 rounded-2xl bg-gradient-to-br ${f.gradient} border border-gray-200/50`}>
              <h3 className="text-lg font-semibold text-gray-900">{f.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultGalleryItems = [
  { title: "Bespoke Suit", desc: "Italian wool, two-piece", gradient: "from-indigo-200 to-purple-200" },
  { title: "Evening Gown", desc: "Silk, floor-length", gradient: "from-purple-200 to-fuchsia-200" },
  { title: "Custom Shirt", desc: "Egyptian cotton, slim fit", gradient: "from-indigo-100 to-blue-200" },
  { title: "Wedding Dress", desc: "Lace overlay, fitted bodice", gradient: "from-purple-100 to-pink-200" },
];

function Portfolio({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portfolio as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Work";
  const description = section?.description as string ?? "A selection of our recent creations";
  const rawItems = section?.items as Array<{ title: string; description: string }> | undefined;
  const galleryItems = rawItems?.map(item => ({
    title: item.title,
    desc: item.description,
    gradient: defaultGalleryItems.find(d => d.title === item.title)?.gradient ?? "from-indigo-200 to-purple-200",
  })) ?? defaultGalleryItems;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Gallery</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${item.gradient} border border-gray-200/50 p-5 flex flex-col justify-end`}>
              <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeasurementBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.measurementBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book a Measurement";
  const description = section?.description as string ?? "Schedule a fitting appointment at your convenience";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Booking</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Full Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            <input type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            <input type="tel" placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all">
              <option>Select Service</option>
              <option>Alterations</option>
              <option>Custom Suit</option>
              <option>Dress / Gown</option>
              <option>Shirt / Blouse</option>
              <option>Trousers / Skirt</option>
            </select>
          </div>
          <textarea placeholder="Additional notes or requests..." rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>Book Appointment</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function TailoringAlterations({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Fabrics", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Booking", href: "#" },
          ],
          cta: { label: "Book a Fitting", href: "#" },
        },
        newsletter: {
          title: "Style Inspiration",
          subtitle: "Fashion tips, fabric care guides, and new collection previews.",
          placeholder: "Your email",
        },
        footer: {
          description: "Expert custom tailoring and alterations. Perfect fit, guaranteed.",
          groups: [
            { title: "Services", links: ["Alterations", "Custom Suits", "Dresses & Gowns", "Shirts", "Repairs"] },
            { title: "Support", links: ["Book a Fitting", "Fabric Guide", "Size Chart", "FAQ", "Contact"] },
            { title: "Connect", links: ["Instagram", "Pinterest", "Facebook", "Yelp", "Reviews"] },
          ],
          socials: ["Instagram", "Pinterest", "Facebook", "Yelp", "Reviews"],
          copyright: "© 2026 TailorStudio. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceCatalog category={category.slug} variantId={variant.id} />
      <FabricOptions category={category.slug} variantId={variant.id} />
      <Portfolio category={category.slug} variantId={variant.id} />
      <MeasurementBooking category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("services", "tailoring", TailoringAlterations);
