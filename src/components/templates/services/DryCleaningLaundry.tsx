import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#38bdf8";
const accentBg = "rgba(56, 189, 248, 0.1)";

const defaultServices = [
  { name: "Dry Cleaning", desc: "Professional dry cleaning for suits, dresses, and delicates", price: "From $4.50/item", icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" },
  { name: "Wash & Fold", desc: "Machine wash, dry, and folded by weight", price: "From $1.50/lb", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { name: "Ironing & Pressing", desc: "Expert pressing for shirts, pants, and formal wear", price: "From $2.50/item", icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" },
  { name: "Stain Removal", desc: "Specialized treatment for tough stains", price: "From $3.00/item", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
  { name: "Comforter & Bedding", desc: "Large item cleaning for comforters and blankets", price: "From $12.00", icon: "M4 6h16M4 12h16M4 18h16" },
  { name: "Leather & Suede Care", desc: "Specialized cleaning for leather and suede", price: "From $15.00", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Dry Cleaning & Laundry Service";
  const headline = hero?.headline as string ?? "Fresh. Clean. Delivered.";
  const description = hero?.description as string ?? "Premium dry cleaning and laundry with free pickup and delivery. Fresh clothes, more time for you.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule Pickup";
  const secondaryCta = hero?.secondaryCta as string ?? "See Pricing";
  const features = hero?.features as string[] ?? ["Free Pickup", "Eco-Friendly", "24hr Service"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-sky-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-100 via-transparent to-transparent" />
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">{lastWord}</span>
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-sky-100 via-white to-blue-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky-200 via-sky-50 to-blue-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-sky-300 via-sky-200 to-blue-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-sky-800 font-medium text-sm">Eco-Friendly</p>
                  <p className="text-sky-600 text-xs mt-1">Fresh & Clean</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>ECO</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServiceMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Services";
  const description = section?.description as string ?? "Everything your wardrobe needs";
  const rawServices = section?.services as Array<{ name: string; description: string; price: string }> | undefined;
  const services = rawServices?.map(s => ({
    name: s.name,
    desc: s.description,
    price: s.price,
    icon: defaultServices.find(d => d.name === s.name)?.icon ?? "",
  })) ?? defaultServices;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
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

const defaultPricingItems = [
  { item: "Shirt (Dry Clean)", price: "$4.50" },
  { item: "Suit (2-piece)", price: "$12.00" },
  { item: "Dress (Short)", price: "$8.00" },
  { item: "Dress (Long/Formal)", price: "$14.00" },
  { item: "Wash & Fold (per lb)", price: "$1.50" },
  { item: "Pants (Press Only)", price: "$3.00" },
  { item: "Comforter (Twin)", price: "$12.00" },
  { item: "Comforter (Queen/King)", price: "$18.00" },
];

function PricingList({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricingList as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Simple & Transparent Pricing";
  const description = section?.description as string ?? "No hidden fees — pay only for what you need";
  const pricingItems = section?.items as Array<{ item: string; price: string }> ?? defaultPricingItems;
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Item / Service</th>
                <th className="text-right py-3 px-4 text-gray-600 font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              {pricingItems.map((p, i) => (
                <tr key={p.item} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-800">{p.item}</td>
                  <td className="py-3 px-4 text-right font-semibold" style={{ color: accent }}>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function PickupScheduling({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pickupScheduling as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Schedule a Pickup";
  const description = section?.description as string ?? "We pick up, clean, and deliver — you relax";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Schedule</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-gray-50 border border-gray-200 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Full Name" className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <input type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <input type="text" placeholder="Street Address" className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all">
              <option>Preferred Day</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
            </select>
          </div>
          <textarea placeholder="Special instructions (optional)..." rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>Schedule Pickup</button>
        </motion.div>
      </div>
    </section>
  );
}

const defaultDeliveryZones = [
  { name: "Zone A — Downtown", coverage: "Free delivery", eta: "Same day", gradient: "from-sky-100 to-blue-100" },
  { name: "Zone B — Midtown", coverage: "Free delivery", eta: "24 hours", gradient: "from-sky-50 to-blue-100" },
  { name: "Zone C — Suburbs", coverage: "Free delivery", eta: "48 hours", gradient: "from-blue-50 to-sky-100" },
  { name: "Zone D — Extended", coverage: "$5 fee", eta: "48 hours", gradient: "from-sky-100 to-cyan-100" },
];

function DeliveryZones({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryZones as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Check Your Zone";
  const description = section?.description as string ?? "Free delivery within most metro areas";
  const rawZones = section?.zones as Array<{ name: string; coverage: string; eta: string }> | undefined;
  const deliveryZones = rawZones?.map(z => ({
    name: z.name,
    coverage: z.coverage,
    eta: z.eta,
    gradient: defaultDeliveryZones.find(d => d.name === z.name)?.gradient ?? "from-sky-100 to-blue-100",
  })) ?? defaultDeliveryZones;
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Delivery Zones</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {deliveryZones.map((z, i) => (
            <motion.div key={z.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-5 rounded-2xl bg-gradient-to-br ${z.gradient} border border-gray-200/50`}>
              <h3 className="text-base font-semibold text-gray-900">{z.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{z.coverage}</p>
              <div className="mt-2 pt-2 border-t border-gray-200/50 flex items-center justify-between">
                <span className="text-xs text-gray-500">ETA</span>
                <span className="text-sm font-semibold" style={{ color: accent }}>{z.eta}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DryCleaningLaundry({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Schedule", href: "#" },
            { label: "Zones", href: "#" },
          ],
          cta: { label: "Schedule Pickup", href: "#" },
        },
        newsletter: {
          title: "Fresh Updates",
          subtitle: "Laundry care tips, promos, and new service announcements.",
          placeholder: "Your email",
        },
        footer: {
          description: "Eco-friendly dry cleaning and laundry with free pickup and delivery.",
          groups: [
            { title: "Services", links: ["Dry Cleaning", "Wash & Fold", "Ironing", "Stain Removal", "All Services"] },
            { title: "Support", links: ["Schedule Pickup", "Delivery Zones", "Pricing", "FAQ", "Contact"] },
            { title: "Company", links: ["About Us", "Sustainability", "Careers", "Reviews", "Partners"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter", "YouTube"],
          copyright: "© 2026 FreshLaundry. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <PricingList category={category.slug} variantId={variant.id} />
      <PickupScheduling category={category.slug} variantId={variant.id} />
      <DeliveryZones category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("services", "laundry", DryCleaningLaundry);
