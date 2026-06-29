import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#d97706";
const accentBg = "rgba(217, 119, 6, 0.15)";

const defaultServices = [
  { name: "Sole Replacement", desc: "Full or partial sole replacement with premium materials", price: "From $35", icon: "M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" },
  { name: "Heel Repair", desc: "Heel tip replacement, block repair, and reinforcement", price: "From $15", icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" },
  { name: "Stitching & Seams", desc: "Re-stitching, seam repair, and reinforcement", price: "From $20", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { name: "Leather Restoration", desc: "Clean, condition, and restore leather shoes and bags", price: "From $45", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
  { name: "Zipper Replacement", desc: "Replace broken zippers on boots and shoes", price: "From $25", icon: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" },
  { name: "Custom Fit", desc: "Stretching, sizing adjustments, and custom orthotics", price: "From $30", icon: "M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Cobbler & Shoe Repair — Since 1985";
  const headline = hero?.headline as string ?? "Shoes Restored Craft Preserved";
  const description = hero?.description as string ?? "Expert shoe repair, restoration, and custom craftsmanship. Quality work with convenient pickup and delivery.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Repair";
  const secondaryCta = hero?.secondaryCta as string ?? "Schedule Pickup";
  const features = hero?.features as string[] ?? ["5,000+ Repairs", "4.9★ Rating", "40 Years"];
  const [hl1, hl2, ...hlRest] = headline.split(" ");
  const hl3 = hlRest.join(" ");
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-950/40 via-[#0a0a0f] to-orange-950/20" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-500/[0.04] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d97706 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-amber-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {badge}
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight leading-[0.9]">
              {hl1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">{hl2}</span>
              <br />
              {hl3}
            </h1>
            <p className="text-base text-white/40 max-w-md mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 transition-all shadow-lg shadow-amber-600/30">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/50 border border-white/10 hover:border-white/20 hover:text-white/70 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-white/30 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-900/50 to-orange-900/50 rotate-12 border border-white/[0.06]" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-amber-800/50 to-orange-800/50 -rotate-6 border border-white/[0.06]" />
              <div className="absolute inset-12 rounded-[1.5rem] bg-gradient-to-br from-amber-700/50 to-orange-700/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/10 backdrop-blur flex items-center justify-center mb-4 border border-white/10">
                    <svg className="w-10 h-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                    </svg>
                  </div>
                  <p className="text-white/60 font-medium text-sm">Expert Craftsmanship</p>
                  <p className="text-white/30 text-xs mt-1">Quality you can feel</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center shadow-lg">
                <span className="text-xs font-black text-white">40yr</span>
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
  const heading = section?.heading as string ?? "Repair Services";
  const description = section?.description as string ?? "Expert craftsmanship for every type of footwear";
  const rawServices = section?.services as Array<{ name: string; description: string; price: string }> | undefined;
  const services = rawServices?.map(s => ({
    name: s.name,
    desc: s.description,
    price: s.price,
    icon: defaultServices.find(d => d.name === s.name)?.icon ?? "",
  })) ?? defaultServices;
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-white/30 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-amber-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white mb-1">{s.name}</h3>
              <p className="text-sm text-white/40 mb-3">{s.desc}</p>
              <span className="text-sm font-semibold text-amber-400">{s.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultPortfolio = [
  { title: "Oxford Revival", desc: "Full restoration — vintage oxfords", gradient: "from-amber-900/30 to-orange-900/30" },
  { title: "Boot Resole", desc: "Heavy-duty work boot resoling", gradient: "from-amber-800/30 to-orange-800/30" },
  { title: "Leather Tote", desc: "Leather bag restoration", gradient: "from-amber-900/20 to-orange-900/20" },
  { title: "Sneaker Refresh", desc: "Clean and restore sneakers", gradient: "from-amber-700/30 to-orange-700/30" },
];

function PortfolioGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portfolioGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Before & After";
  const description = section?.description as string ?? "See the difference our craftsmanship makes";
  const rawItems = section?.items as Array<{ title: string; description: string }> | undefined;
  const items = rawItems?.map(item => ({
    title: item.title,
    desc: item.description,
    gradient: defaultPortfolio.find(d => d.title === item.title)?.gradient ?? "",
  })) ?? defaultPortfolio;
  return (
    <section className="py-24 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-white/30 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">View Gallery →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${p.gradient} border border-white/[0.06] p-5 flex flex-col justify-end`}>
              <h3 className="text-base font-semibold text-white">{p.title}</h3>
              <p className="text-xs text-white/50 mt-1">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultPricingItems = [
  { service: "Sole Replacement (Full)", price: "$45–$65" },
  { service: "Sole Replacement (Half)", price: "$30–$40" },
  { service: "Heel Tip Replacement", price: "$15–$20" },
  { service: "Heel Block Repair", price: "$20–$30" },
  { service: "Stitching Repair", price: "$20–$35" },
  { service: "Leather Restoration", price: "$45–$80" },
  { service: "Zipper Replacement", price: "$25–$45" },
  { service: "Shoe Stretching", price: "$20–$30" },
];

function Pricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricing as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Transparent Pricing";
  const description = section?.description as string ?? "No hidden fees — pay only for the work you need";
  const pricingItems = section?.items as Array<{ service: string; price: string }> ?? defaultPricingItems;
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-white/30 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-3 px-4 text-white/40 font-medium">Service</th>
                <th className="text-right py-3 px-4 text-white/40 font-medium">Price Range</th>
              </tr>
            </thead>
            <tbody>
              {pricingItems.map((item, i) => (
                <tr key={item.service} className="border-b border-white/[0.04]">
                  <td className="py-3 px-4 text-white/80">{item.service}</td>
                  <td className="py-3 px-4 text-right text-amber-400 font-semibold">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function PickupDelivery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pickupDelivery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Pickup & Delivery";
  const description = section?.description as string ?? "Don't have time to visit our shop? We'll pick up your shoes and deliver them back — good as new.";
  const features = section?.features as string[] ?? ["Free pickup within 5 miles", "48-hour turnaround available", "Contactless drop-off & delivery", "Track your repair status online"];
  return (
    <section className="py-24 bg-[#0a0a0f] border-y border-white/[0.04] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.04] via-[#0a0a0f] to-orange-500/[0.02]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Convenience</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{description}</p>
            <ul className="space-y-3 mb-8">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/50">
                  <svg className="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 transition-all shadow-lg shadow-amber-600/30">Schedule Pickup</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-white/[0.02] border border-white/[0.06] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <p className="text-white font-semibold">Free Pickup & Delivery</p>
                <p className="text-white/30 text-sm mt-1">Within 5-mile radius</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function CobblerShoeRepair({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Portfolio", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Pickup", href: "#" },
          ],
          cta: { label: "Book a Repair", href: "#" },
        },
        newsletter: {
          title: "Stay in Step",
          subtitle: "Monthly shoe care tips, special offers, and craftsmanship stories.",
          placeholder: "Your email",
        },
        footer: {
          description: "Expert shoe repair and restoration since 1985. Craftsmanship you can trust.",
          groups: [
            { title: "Services", links: ["Sole Replacement", "Heel Repair", "Leather Restoration", "Custom Fit", "All Services"] },
            { title: "Support", links: ["Book a Repair", "Schedule Pickup", "Track Order", "FAQ", "Contact Us"] },
            { title: "Connect", links: ["Instagram", "Facebook", "Yelp", "Google Business", "Reviews"] },
          ],
          socials: ["Instagram", "Facebook", "Yelp", "Google Business", "Reviews"],
          copyright: "© 2026 CobblerCraft. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <PortfolioGallery category={category.slug} variantId={variant.id} />
      <Pricing category={category.slug} variantId={variant.id} />
      <PickupDelivery category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("services", "cobbler", CobblerShoeRepair);
