import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#06b6d4";
const accentBg = "rgba(6, 182, 212, 0.1)";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Electronics & Device Repair";
  const headline = hero?.headline as string ?? "We Fix It Right.";
  const description = hero?.description as string ?? "Expert repair for phones, laptops, tablets, and gadgets. Fast turnaround, fair pricing, backed by warranty.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Repair";
  const secondaryCta = hero?.secondaryCta as string ?? "Check Pricing";
  const features = hero?.features as string[] ?? ["90-Day Warranty", "Same-Day Repair", "Certified Techs"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-cyan-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100 via-transparent to-transparent" />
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">{lastWord}</span>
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-cyan-100 via-white to-blue-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-200 via-cyan-50 to-blue-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-cyan-300 via-cyan-200 to-blue-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                    </svg>
                  </div>
                  <p className="text-cyan-800 font-medium text-sm">Expert Repair</p>
                  <p className="text-cyan-600 text-xs mt-1">Fast. Reliable. Guaranteed.</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>FIX</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const defaultRepairServices = [
  { name: "Screen Replacement", desc: "Cracked or broken screen repair", price: "$79+", time: "1–2 hrs", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { name: "Battery Replacement", desc: "New battery for extended life", price: "$49+", time: "1 hr", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { name: "Water Damage Repair", desc: "Corrosion cleaning & component fix", price: "$99+", time: "24–48 hrs", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
  { name: "Charging Port Fix", desc: "Port replacement & cleaning", price: "$59+", time: "1–2 hrs", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { name: "Software Issues", desc: "OS reinstall, virus removal, setup", price: "$39+", time: "2–4 hrs", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { name: "Audio & Speaker Fix", desc: "Speaker, mic, and audio jack repair", price: "$45+", time: "1–2 hrs", icon: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" },
];

function RepairServices({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.repairServices as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What We Fix";
  const description = section?.description as string ?? "Fast, reliable repairs for all your devices";
  const rawServices = section?.services as Array<{ name: string; description: string; price: string; time?: string }> | undefined;
  const repairServices = rawServices?.map(s => ({
    name: s.name,
    desc: s.description,
    price: s.price,
    time: s.time ?? "1 hr",
    icon: defaultRepairServices.find(d => d.name === s.name)?.icon ?? "",
  })) ?? defaultRepairServices;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Repair Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>See All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {repairServices.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: accentBg }}>
                <svg className="w-6 h-6" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{s.desc}</p>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-sm font-semibold" style={{ color: accent }}>{s.price}</span>
                <span className="text-xs text-gray-400">{s.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultTurnaroundTimes = [
  { label: "Screen Repairs", time: "1–2 hours", icon: "⚡" },
  { label: "Battery Swaps", time: "1 hour", icon: "🔋" },
  { label: "Water Damage", time: "24–48 hours", icon: "💧" },
  { label: "Software Fixes", time: "2–4 hours", icon: "🔧" },
  { label: "Component Repair", time: "24 hours", icon: "🔩" },
  { label: "Diagnostic", time: "30 min", icon: "🔍" },
];

function Turnaround({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.turnaround as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Fast Turnaround Times";
  const description = section?.description as string ?? "Most repairs completed same day";
  const rawItems = section?.items as Array<{ label: string; time: string }> | undefined;
  const turnaroundTimes = rawItems?.map(item => ({
    label: item.label,
    time: item.time,
    icon: defaultTurnaroundTimes.find(d => d.label === item.label)?.icon ?? "⚡",
  })) ?? defaultTurnaroundTimes;
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Turnaround</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {turnaroundTimes.map((t, i) => (
            <motion.div key={t.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm text-center">
              <span className="text-2xl mb-2 block">{t.icon}</span>
              <h3 className="text-sm font-semibold text-gray-900">{t.label}</h3>
              <p className="text-xs text-gray-500 mt-1">{t.time}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultWarrantyItems = [
  { title: "Parts Warranty", desc: "All replacement parts carry a 90-day warranty against defects" },
  { title: "Labor Guarantee", desc: "If the same issue recurs within 30 days, we re-fix for free" },
  { title: "Satisfaction Promise", desc: "Not happy with the repair? We'll make it right or refund" },
  { title: "Certified Parts", desc: "We use only high-quality, tested replacement components" },
];

function WarrantyInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.warrantyInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "We Stand Behind Our Work";
  const description = section?.description as string ?? "Every repair comes with our comprehensive warranty and satisfaction guarantee. We fix it right, or we fix it free.";
  const rawItems = section?.items as Array<{ title: string; description: string }> | undefined;
  const warrantyItems = rawItems?.map(item => ({
    title: item.title,
    desc: item.description,
  })) ?? defaultWarrantyItems;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Warranty</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            <ul className="space-y-3 mb-8">
              {warrantyItems.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gray-50 border border-gray-200 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4" style={{ background: accentBg }}>
                  <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-900 font-semibold">90-Day Warranty</p>
                <p className="text-gray-500 text-sm mt-1">On all parts and labor</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BookingForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bookingForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Schedule Your Repair";
  const description = section?.description as string ?? "Drop off or mail in — we make it easy";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Book Now</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Full Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" />
            <input type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" />
            <input type="tel" placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all">
              <option>Select Device</option>
              <option>iPhone</option>
              <option>Android Phone</option>
              <option>Laptop</option>
              <option>Tablet</option>
              <option>Other</option>
            </select>
          </div>
          <textarea placeholder="Describe the issue..." rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>Book Repair</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function RepairShop({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Turnaround", href: "#" },
            { label: "Warranty", href: "#" },
            { label: "Book Now", href: "#" },
          ],
          cta: { label: "Book a Repair", href: "#" },
        },
        newsletter: {
          title: "Tech Tips & Offers",
          subtitle: "Device care tips, repair guides, and exclusive discounts straight to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Expert electronics repair with fast turnaround and a warranty you can trust.",
          groups: [
            { title: "Services", links: ["Screen Repair", "Battery Replacement", "Water Damage", "Software Fixes", "All Services"] },
            { title: "Support", links: ["Book a Repair", "Shipping Info", "Warranty", "FAQ", "Contact"] },
            { title: "Company", links: ["About Us", "Locations", "Careers", "Reviews", "Partners"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter", "YouTube"],
          copyright: "© 2026 FixIt Repair. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <RepairServices category={category.slug} variantId={variant.id} />
      <Turnaround category={category.slug} variantId={variant.id} />
      <WarrantyInfo category={category.slug} variantId={variant.id} />
      <BookingForm category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("services", "repair-shop", RepairShop);
