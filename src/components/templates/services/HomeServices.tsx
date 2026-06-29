import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#10b981";
const accentBg = "rgba(16, 185, 129, 0.1)";

const defaultOfferings = [
  { name: "Deep Cleaning", desc: "Full home or office cleaning service", price: "From $120", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
  { name: "Plumbing", desc: "Leaks, clogs, installations, and repairs", price: "From $85", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { name: "Electrical", desc: "Wiring, fixtures, outlets, and safety checks", price: "From $95", icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" },
  { name: "Moving Help", desc: "Loading, unloading, and heavy lifting", price: "From $150", icon: "M8 16H3a1 1 0 01-1-1V9a1 1 0 011-1h5m6 0h5a1 1 0 011 1v6a1 1 0 01-1 1h-5M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
  { name: "Gardening", desc: "Lawn care, pruning, and garden maintenance", price: "From $80", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { name: "Handyman", desc: "General repairs, assembly, and odd jobs", price: "From $65", icon: "M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Professional Home Services";
  const headline = hero?.headline as string ?? "Your Home, Well Cared For";
  const description = hero?.description as string ?? "Professional cleaning, plumbing, electrical, and maintenance services. Book trusted pros in minutes.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Service";
  const secondaryCta = hero?.secondaryCta as string ?? "See Pricing";
  const features = hero?.features as string[] ?? ["Trusted Pros", "Instant Booking", "Satisfaction Guaranteed"];
  const words = headline.split(" ");
  const headlineLine1 = words.slice(0, 2).join(" ");
  const headlineLine2 = words.slice(2, 4).join(" ");
  const headlineLine3 = words.slice(4).join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold mb-6" style={{ color: accent }}>
              <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.9] mb-4">
              {headlineLine1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">{headlineLine2}</span>
              <br />
              {headlineLine3}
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-emerald-100 via-white to-teal-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200 via-emerald-50 to-teal-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-emerald-300 via-emerald-200 to-teal-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <p className="text-emerald-800 font-medium text-sm">Home Services</p>
                  <p className="text-emerald-600 text-xs mt-1">Professional & Reliable</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>PRO</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServiceOfferings({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceOfferings as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What We Offer";
  const description = section?.description as string ?? "Professional home services at your fingertips";
  const rawOfferings = section?.offerings as Array<{ name: string; description: string; price: string }> | undefined;
  const offerings = rawOfferings?.map(o => ({
    name: o.name,
    desc: o.description,
    price: o.price,
    icon: defaultOfferings.find(d => d.name === o.name)?.icon ?? "",
  })) ?? defaultOfferings;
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
          {offerings.map((o, i) => (
            <motion.div key={o.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: accentBg }}>
                <svg className="w-6 h-6" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={o.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{o.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{o.desc}</p>
              <span className="text-sm font-semibold" style={{ color: accent }}>{o.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultZones = [
  { name: "Downtown", coverage: "Full coverage", eta: "30 min", gradient: "from-emerald-100 to-teal-100" },
  { name: "Westside", coverage: "Full coverage", eta: "45 min", gradient: "from-emerald-50 to-teal-100" },
  { name: "Eastside", coverage: "Limited coverage", eta: "60 min", gradient: "from-teal-50 to-emerald-100" },
  { name: "North Suburbs", coverage: "Full coverage", eta: "45 min", gradient: "from-emerald-100 to-green-100" },
  { name: "South County", coverage: "Limited coverage", eta: "60 min", gradient: "from-teal-100 to-emerald-50" },
  { name: "Greater Metro", coverage: "Premium only", eta: "75 min", gradient: "from-green-50 to-teal-100" },
];

function ServiceAreas({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceAreas as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Where We Serve";
  const description = section?.description as string ?? "Fast response times across the metro area";
  const rawZones = section?.zones as Array<{ name: string; coverage: string; eta: string }> | undefined;
  const zones = rawZones?.map(z => ({
    name: z.name,
    coverage: z.coverage,
    eta: z.eta,
    gradient: defaultZones.find(d => d.name === z.name)?.gradient ?? "from-emerald-100 to-teal-100",
  })) ?? defaultZones;
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Service Areas</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {zones.map((z, i) => (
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

const defaultPricingTable = [
  { service: "Deep Cleaning (up to 2 beds)", price: "$120" },
  { service: "Deep Cleaning (up to 4 beds)", price: "$180" },
  { service: "Plumbing Visit + Fix", price: "$85" },
  { service: "Electrical Inspection", price: "$95" },
  { service: "Moving (2 hrs, 2 movers)", price: "$150" },
  { service: "Gardening (per hour)", price: "$40" },
  { service: "Handyman (per hour)", price: "$55" },
  { service: "Emergency Call-out", price: "$150" },
];

function TransparentPricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.transparentPricing as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Transparent Pricing";
  const description = section?.description as string ?? "No hidden fees, no surprises. You'll see the full price before you book.";
  const features = section?.features as string[] ?? ["Upfront pricing before booking", "No hidden service fees", "Free cancellation within 24 hours", "Satisfaction guaranteed on every job"];
  const pricingTable = section?.items as Array<{ service: string; price: string }> ?? defaultPricingTable;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Pricing</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            <ul className="space-y-3 mb-8">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>Get a Quote</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600 font-medium">Service</th>
                  <th className="text-right py-3 px-4 text-gray-600 font-medium">Price</th>
                </tr>
              </thead>
              <tbody>
                {pricingTable.map((r, i) => (
                  <tr key={r.service} className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-800">{r.service}</td>
                    <td className="py-3 px-4 text-right font-semibold" style={{ color: accent }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BookingForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bookingForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book a Service";
  const description = section?.description as string ?? "Schedule your appointment in seconds";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Book Online</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Full Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
            <input type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
            <input type="tel" placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all">
              <option>Select Service</option>
              <option>Deep Cleaning</option>
              <option>Plumbing</option>
              <option>Electrical</option>
              <option>Moving Help</option>
              <option>Gardening</option>
              <option>Handyman</option>
            </select>
          </div>
          <textarea placeholder="Describe what you need done..." rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>Book Now</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomeServices({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Service Areas", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Book Now", href: "#" },
          ],
          cta: { label: "Book a Service", href: "#" },
        },
        newsletter: {
          title: "Home Care Tips",
          subtitle: "Maintenance guides, seasonal tips, and exclusive offers for subscribers.",
          placeholder: "Your email",
        },
        footer: {
          description: "Professional home services you can trust. Book online and get your home cared for.",
          groups: [
            { title: "Services", links: ["Deep Cleaning", "Plumbing", "Electrical", "Moving Help", "Handyman"] },
            { title: "Support", links: ["Book a Service", "Service Areas", "Pricing", "FAQ", "Contact"] },
            { title: "Company", links: ["About Us", "Careers", "Reviews", "Blog", "Partners"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter", "YouTube"],
          copyright: "© 2026 HomeCare Services. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceOfferings category={category.slug} variantId={variant.id} />
      <ServiceAreas category={category.slug} variantId={variant.id} />
      <TransparentPricing category={category.slug} variantId={variant.id} />
      <BookingForm category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("services", "home-services", HomeServices);
