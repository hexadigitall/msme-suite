import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#f59e0b";
const accentBg = "rgba(245, 158, 11, 0.1)";

const catGradients = ["from-amber-100 to-orange-100", "from-yellow-100 to-amber-100", "from-orange-100 to-red-100", "from-amber-50 to-yellow-100", "from-stone-100 to-amber-50", "from-orange-50 to-amber-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Wholesale Clothing Supplier";
  const headline = hero?.headline as string ?? "Stock Your Store in Bulk";
  const description = hero?.description as string ?? "Premium wholesale clothing with unbeatable bulk pricing. Thousands of styles, all sizes, ready to ship.";
  const primaryCta = hero?.primaryCta as string ?? "Browse Catalog";
  const secondaryCta = hero?.secondaryCta as string ?? "Request Quote";
  const tags = hero?.tags as string[] ?? ["500+ Styles", "All Sizes Available", "Bulk Discounts"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-amber-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold mb-6" style={{ color: accent }}>
              <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.9] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">{lastWord}</span>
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
              {tags.map((t: string) => (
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-amber-100 via-white to-orange-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-amber-200 via-amber-50 to-orange-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-amber-300 via-amber-200 to-orange-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <p className="text-amber-800 font-medium text-sm">Premium Quality</p>
                  <p className="text-amber-600 text-xs mt-1">Bulk Collection</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>BULK</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const pricingTierColors = ["from-amber-50 to-orange-50", "from-amber-100 to-orange-100", "from-amber-200 to-orange-200", "from-amber-300 to-orange-300"];

function Catalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.catalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Browse by Category";
  const subtitle = section?.subtitle as string ?? "Curated collections for every retail need";
  const items = section?.items as Array<{ name: string; items: string }> ?? [
    { name: "T-Shirts & Tops", items: "48 styles" },
    { name: "Pants & Jeans", items: "36 styles" },
    { name: "Outerwear", items: "28 styles" },
    { name: "Activewear", items: "32 styles" },
    { name: "Formal Wear", items: "24 styles" },
    { name: "Accessories", items: "42 styles" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Product Catalog</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((cat: { name: string; items: string }, i: number) => (
            <motion.a key={cat.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-2xl aspect-[4/3] block">
              <div className={`absolute inset-0 bg-gradient-to-br ${catGradients[i]} group-hover:scale-105 transition-transform duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-semibold text-gray-900">{cat.name}</h3>
                <p className="text-sm text-gray-600">{cat.items}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BulkPricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bulkPricing as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Tiered Pricing for Every Buyer";
  const subtitle = section?.subtitle as string ?? "The more you buy, the more you save";
  const tiers = section?.tiers as Array<{ tier: string; qty: string; discount: string; price: string }> ?? [
    { tier: "Starter", qty: "50–200 pcs", discount: "5% off", price: "$12.50/pc" },
    { tier: "Business", qty: "201–500 pcs", discount: "12% off", price: "$10.80/pc" },
    { tier: "Enterprise", qty: "501–2000 pcs", discount: "20% off", price: "$9.20/pc" },
    { tier: "Wholesale Pro", qty: "2000+ pcs", discount: "Custom pricing", price: "Contact us" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Bulk Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tiers.map((t: { tier: string; qty: string; discount: string; price: string }, i: number) => (
            <motion.div key={t.tier} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-6 rounded-2xl bg-gradient-to-br ${pricingTierColors[i]} border border-amber-200/50`}>
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: accent }}>{t.tier}</span>
              <p className="text-2xl font-bold text-gray-900 mt-2">{t.price}</p>
              <p className="text-sm text-gray-600 mt-1">{t.qty}</p>
              <div className="mt-3 pt-3 border-t border-amber-200/50">
                <span className="text-sm font-medium text-green-700">{t.discount}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const sizeData = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

function SizeChart({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.sizeChart as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Accurate Sizing for Every Fit";
  const subtitle = section?.subtitle as string ?? "Standardized measurements across all our products";
  const sizeCharts = section?.sizeCharts as Array<{ label: string; values: string[] }> ?? [
    { label: "Tops (Chest)", values: ["34\u2033", "36\u2033", "38\u2033", "40\u2033", "43\u2033", "46\u2033", "49\u2033"] },
    { label: "Waist (Pants)", values: ["26\u2033", "28\u2033", "30\u2033", "32\u2033", "34\u2033", "37\u2033", "40\u2033"] },
    { label: "Inseam", values: ["30\u2033", "30\u2033", "31\u2033", "31\u2033", "32\u2033", "32\u2033", "33\u2033"] },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Size Guide</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Measurement</th>
                {sizeData.map((s) => (
                  <th key={s} className="py-3 px-4 text-center font-semibold" style={{ color: accent }}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeCharts.map((row: { label: string; values: string[] }) => (
                <tr key={row.label} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700 font-medium">{row.label}</td>
                  {row.values.map((v: string, j: number) => (
                    <td key={j} className="py-3 px-4 text-center text-gray-600">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function OrderInquiry({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.orderInquiry as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Submit an Order Inquiry";
  const subtitle = section?.subtitle as string ?? "Tell us what you need and we'll get back within 24 hours";
  const namePlaceholder = section?.namePlaceholder as string ?? "Full Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Business Email";
  const companyPlaceholder = section?.companyPlaceholder as string ?? "Company Name";
  const messagePlaceholder = section?.messagePlaceholder as string ?? "Tell us about the products you need...";
  const submitCta = section?.submitCta as string ?? "Submit Inquiry";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Get Started</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder={namePlaceholder} className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" />
            <input type="email" placeholder={emailPlaceholder} className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" />
            <input type="text" placeholder={companyPlaceholder} className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all">
              <option>Estimated Quantity</option>
              <option>50\u2013200 pcs</option>
              <option>201\u2013500 pcs</option>
              <option>501\u20132000 pcs</option>
              <option>2000+ pcs</option>
            </select>
          </div>
          <textarea placeholder={messagePlaceholder} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>{submitCta}</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function BulkClothing({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Catalog", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Size Charts", href: "#" },
            { label: "Inquiry", href: "#" },
          ],
          cta: { label: "Request Quote", href: "#" },
        },
        newsletter: {
          title: "Stay Stocked. Stay Ahead.",
          subtitle: "Get wholesale deals, new arrivals, and inventory tips delivered weekly.",
          placeholder: "Your business email",
        },
        footer: {
          description: "Your trusted partner for wholesale clothing. Quality bulk inventory, competitive prices, global shipping.",
          groups: [
            { title: "Catalog", links: ["T-Shirts", "Pants", "Outerwear", "Activewear", "Formal Wear"] },
            { title: "Support", links: ["Shipping Info", "Returns Policy", "Size Guide", "FAQ", "Contact Us"] },
            { title: "Company", links: ["About Us", "Sustainability", "Careers", "Press", "Partners"] },
          ],
          socials: ["Instagram", "Twitter", "LinkedIn"],
          copyright: "\u00A9 2026 BulkClothing. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Catalog category={category.slug} variantId={variant.id} />
      <BulkPricing category={category.slug} variantId={variant.id} />
      <SizeChart category={category.slug} variantId={variant.id} />
      <OrderInquiry category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("wholesale", "bulk-clothing", BulkClothing);
