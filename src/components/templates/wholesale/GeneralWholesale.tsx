import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#0ea5e9";
const accentBg = "rgba(14, 165, 233, 0.1)";

const catGradients = ["from-sky-100 to-blue-100", "from-indigo-100 to-sky-100", "from-sky-50 to-indigo-100", "from-blue-100 to-sky-100", "from-indigo-50 to-sky-100", "from-sky-100 to-cyan-100"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Everything Wholesale";
  const headline = hero?.headline as string ?? "Everything Wholesale Under One Roof";
  const description = hero?.description as string ?? "From electronics to home goods — shop thousands of wholesale products with competitive pricing and low MOQs.";
  const primaryCta = hero?.primaryCta as string ?? "Shop Categories";
  const secondaryCta = hero?.secondaryCta as string ?? "B2B Login";
  const tags = hero?.tags as string[] ?? ["10K+ Products", "Low MOQ", "B2B Portal"];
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
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">{lastWord}</span>
              <br />
              Under One Roof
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-sky-100 via-white to-indigo-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky-200 via-sky-50 to-indigo-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-sky-300 via-sky-200 to-indigo-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <p className="text-sky-800 font-medium text-sm">Wholesale Hub</p>
                  <p className="text-sky-600 text-xs mt-1">Everything Wholesale</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>B2B</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CategoryCards({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.categoryCards as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Categories";
  const title = section?.title as string ?? "Explore Product Categories";
  const description = section?.description as string ?? "Thousands of products across diverse wholesale categories";
  const viewAllText = section?.viewAllText as string ?? "View All →";
  const items = section?.items as Array<{ name: string; desc: string; count: string }> ?? [
    { name: "Electronics", desc: "Gadgets, accessories, components", count: "2,400+ products" },
    { name: "Home & Living", desc: "Furniture, decor, kitchenware", count: "1,800+ products" },
    { name: "Fashion", desc: "Apparel, accessories, footwear", count: "3,200+ products" },
    { name: "Beauty", desc: "Skincare, cosmetics, wellness", count: "1,500+ products" },
    { name: "Office Supply", desc: "Stationery, equipment, furniture", count: "950+ products" },
    { name: "Sports & Outdoors", desc: "Equipment, gear, activewear", count: "1,100+ products" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm font-medium transition-colors" style={{ color: accent }}>{viewAllText}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((cat, i) => (
            <motion.a key={cat.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-6 rounded-2xl bg-gradient-to-br ${catGradients[i % catGradients.length]} border border-gray-200/50 block`}>
              <h3 className="text-lg font-semibold text-gray-900">{cat.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{cat.desc}</p>
              <div className="mt-3 pt-3 border-t border-gray-200/50 flex items-center justify-between">
                <span className="text-xs text-gray-500">{cat.count}</span>
                <span className="text-xs font-medium transition-colors" style={{ color: accent }}>Shop →</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WholesalePricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.wholesalePricing as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Pricing";
  const title = section?.title as string ?? "Transparent Wholesale Pricing";
  const description = section?.description as string ?? "See the real wholesale price — no hidden fees";
  const headers = section?.headers as string[] ?? ["Product", "Wholesale Price", "Retail Value", "Min Order"];
  const items = section?.items as Array<{ product: string; wholesale: string; retail: string; moq: string }> ?? [
    { product: "Bluetooth Earbuds", wholesale: "$8.50", retail: "$24.99", moq: "50 pcs" },
    { product: "Stainless Water Bottle", wholesale: "$4.20", retail: "$14.99", moq: "100 pcs" },
    { product: "Cotton Tote Bag", wholesale: "$2.80", retail: "$9.99", moq: "200 pcs" },
    { product: "Phone Case (Universal)", wholesale: "$3.50", retail: "$12.99", moq: "100 pcs" },
    { product: "LED Desk Lamp", wholesale: "$7.90", retail: "$22.99", moq: "50 pcs" },
    { product: "Yoga Mat", wholesale: "$6.40", retail: "$19.99", moq: "100 pcs" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                {headers.map((h: string) => (
                  <th key={h} className="text-left py-3 px-4 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((r, i) => (
                <tr key={r.product} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900 font-medium">{r.product}</td>
                  <td className="py-3 px-4 font-semibold" style={{ color: accent }}>{r.wholesale}</td>
                  <td className="py-3 px-4 text-gray-600">{r.retail}</td>
                  <td className="py-3 px-4 text-gray-600">{r.moq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function MOQSection({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.moqSection as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "MOQ";
  const title = section?.title as string ?? "Minimum Order Quantities";
  const description = section?.description as string ?? "We keep our MOQs low so small businesses can compete. Need less? Contact us for sample options.";
  const features = section?.features as string[] ?? ["Low minimums across all categories", "Sample orders available", "Tiered pricing for volume", "No membership fees"];
  const items = section?.items as Array<{ label: string; qty: string; note: string }> ?? [
    { label: "Standard Products", qty: "50 pcs", note: "Most categories" },
    { label: "Premium Products", qty: "25 pcs", note: "Higher value items" },
    { label: "Custom Orders", qty: "Varies", note: "Contact for details" },
    { label: "Sample Orders", qty: "1\u20135 pcs", note: "Full price + shipping" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
            {items.map((m, i) => (
              <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-gray-50 border border-gray-200">
                <span className="text-xs tracking-wider uppercase text-gray-500">{m.label}</span>
                <p className="text-xl font-bold text-gray-900 mt-1">{m.qty}</p>
                <p className="text-xs text-gray-400 mt-1">{m.note}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            <ul className="space-y-3">
              {features.map((item: string) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function B2BSignup({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.b2bSignup as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "B2B Portal";
  const title = section?.title as string ?? "Create Your B2B Account";
  const description = section?.description as string ?? "Unlock wholesale pricing, bulk ordering, and account management";
  const cta = section?.cta as string ?? "Create B2B Account";
  const fields = section?.fields as Array<{ type: string; placeholder: string; options?: string[] }> | undefined;
  const textareaPlaceholder = section?.textareaPlaceholder as string ?? "Tell us about your business...";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Business Name" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <input type="email" placeholder="Business Email" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <input type="tel" placeholder="Phone Number" className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all">
              <option>Business Type</option>
              <option>Retailer</option>
              <option>Distributor</option>
              <option>Wholesaler</option>
              <option>Manufacturer</option>
            </select>
          </div>
          <textarea placeholder={textareaPlaceholder} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>{cta}</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function GeneralWholesale({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Categories", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "MOQ", href: "#" },
            { label: "B2B Portal", href: "#" },
          ],
          cta: { label: "B2B Login", href: "#" },
        },
        newsletter: {
          title: "Get Wholesale Deals",
          subtitle: "Weekly deals, new products, and market insights for B2B buyers.",
          placeholder: "Your business email",
        },
        footer: {
          description: "Your trusted B2B marketplace for wholesale products across every category.",
          groups: [
            { title: "Categories", links: ["Electronics", "Home & Living", "Fashion", "Beauty", "Sports"] },
            { title: "Support", links: ["Shipping Info", "Returns Policy", "MOQ Guide", "FAQ", "Contact"] },
            { title: "Company", links: ["About Us", "B2B Portal", "Careers", "Press", "Partners"] },
          ],
          socials: ["LinkedIn", "Twitter", "Facebook"],
          copyright: "\u00A9 2026 WholesaleHub. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CategoryCards category={category.slug} variantId={variant.id} />
      <WholesalePricing category={category.slug} variantId={variant.id} />
      <MOQSection category={category.slug} variantId={variant.id} />
      <B2BSignup category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("wholesale", "general-wholesale", GeneralWholesale);
