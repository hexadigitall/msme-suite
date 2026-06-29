import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#ea580c";
const accentBg = "rgba(234, 88, 12, 0.1)";

const contentGradients = ["from-orange-100 to-red-100", "from-orange-50 to-amber-100", "from-red-50 to-orange-100", "from-amber-50 to-orange-50", "from-orange-100 to-yellow-100", "from-stone-50 to-gray-100"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Clothes in Bale — Import & Wholesale";
  const headline = hero?.headline as string ?? "Discover the Treasure in Every Bale";
  const description = hero?.description as string ?? "Premium graded clothing bales sourced globally. Grade A, B, and C options for every budget and market.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Bales";
  const secondaryCta = hero?.secondaryCta as string ?? "Order Now";
  const tags = hero?.tags as string[] ?? ["Grade A Quality", "Global Sourcing", "Best Prices"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-orange-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-100 via-transparent to-transparent" />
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">{lastWord}</span>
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-orange-100 via-white to-red-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-orange-200 via-orange-50 to-red-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-orange-300 via-orange-200 to-red-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <p className="text-orange-800 font-medium text-sm">Premium Bales</p>
                  <p className="text-orange-600 text-xs mt-1">Graded & Sorted</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>BALE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const baleTypeGradients = ["from-green-50 to-emerald-100", "from-amber-50 to-orange-100", "from-stone-50 to-gray-100"];

function BaleTypesSection({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.baleTypes as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Choose Your Grade";
  const subtitle = section?.subtitle as string ?? "Every bale is hand-sorted and graded for quality assurance";
  const items = section?.items as Array<{ grade: string; description: string; price: string; weight: string; tag: string }> ?? [
    { grade: "Grade A", description: "Premium quality — brand names, minimal wear, sorted by type", price: "$2.50/kg", weight: "45\u201350 kg", tag: "Best Value" },
    { grade: "Grade B", description: "Good quality — mixed labels, gentle wear, assorted types", price: "$1.80/kg", weight: "45\u201350 kg", tag: "Popular" },
    { grade: "Grade C", description: "Budget-friendly — mixed quality, unsorted, great for recycling", price: "$1.10/kg", weight: "50\u201355 kg", tag: "Economy" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Bale Types</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((b: { grade: string; description: string; price: string; weight: string; tag: string }, i: number) => (
            <motion.div key={b.grade} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-8 rounded-2xl bg-gradient-to-br ${baleTypeGradients[i]} border border-gray-200/50 relative`}>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold text-white mb-4" style={{ background: accent }}>{b.tag}</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{b.grade}</h3>
              <p className="text-sm text-gray-600 mb-4">{b.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Price</span><span className="font-semibold text-gray-900">{b.price}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Weight</span><span className="font-semibold text-gray-900">{b.weight}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingTable({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricingTable as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Pricing Per Bale";
  const subtitle = section?.subtitle as string ?? "Volume discounts available for bulk orders";
  const rows = section?.rows as Array<{ qty: string; priceA: string; priceB: string; priceC: string }> ?? [
    { qty: "1\u20135 bales", priceA: "$2.50/kg", priceB: "$1.80/kg", priceC: "$1.10/kg" },
    { qty: "6\u201315 bales", priceA: "$2.30/kg", priceB: "$1.65/kg", priceC: "$1.00/kg" },
    { qty: "16\u201330 bales", priceA: "$2.10/kg", priceB: "$1.50/kg", priceC: "$0.90/kg" },
    { qty: "30+ bales", priceA: "Contact us", priceB: "Contact us", priceC: "Contact us" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Quantity</th>
                <th className="py-3 px-4 text-center font-semibold text-green-700">Grade A</th>
                <th className="py-3 px-4 text-center font-semibold" style={{ color: accent }}>Grade B</th>
                <th className="py-3 px-4 text-center font-semibold text-gray-600">Grade C</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row: { qty: string; priceA: string; priceB: string; priceC: string }) => (
                <tr key={row.qty} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700 font-medium">{row.qty}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{row.priceA}</td>
                  <td className="py-3 px-4 text-center font-medium" style={{ color: accent }}>{row.priceB}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{row.priceC}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ContentsPreview({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.contentsPreview as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Typical Bale Contents";
  const subtitle = section?.subtitle as string ?? "Estimated composition of a standard Grade A bale";
  const items = section?.items as Array<{ type: string; percent: string }> ?? [
    { type: "T-Shirts", percent: "35%" },
    { type: "Polo Shirts", percent: "20%" },
    { type: "Jeans & Pants", percent: "18%" },
    { type: "Jackets & Hoodies", percent: "12%" },
    { type: "Shorts & Skirts", percent: "10%" },
    { type: "Other Items", percent: "5%" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>What's Inside</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {items.map((c: { type: string; percent: string }, i: number) => (
            <motion.div key={c.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-6 rounded-2xl bg-gradient-to-br ${contentGradients[i]} border border-gray-200/50`}>
              <h3 className="text-lg font-semibold text-gray-900">{c.type}</h3>
              <p className="text-3xl font-bold mt-2" style={{ color: accent }}>{c.percent}</p>
              <p className="text-xs text-gray-500 mt-1">of average bale</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const qtyOptions = ["1\u20135", "6\u201315", "16\u201330", "30+"];
const gradeOptions = ["Grade A", "Grade B", "Grade C"];

function OrderForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.orderForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Place Your Order";
  const subtitle = section?.subtitle as string ?? "Fill out the form below and our team will confirm availability";
  const namePlaceholder = section?.namePlaceholder as string ?? "Full Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Email Address";
  const messagePlaceholder = section?.messagePlaceholder as string ?? "Additional notes or requests...";
  const submitCta = section?.submitCta as string ?? "Submit Order Request";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>Order Now</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder={namePlaceholder} className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all" />
            <input type="email" placeholder={emailPlaceholder} className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all" />
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all">
              <option>Select Grade</option>
              {gradeOptions.map(g => <option key={g}>{g}</option>)}
            </select>
            <select className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all">
              <option>Quantity (bales)</option>
              {qtyOptions.map(q => <option key={q}>{q}</option>)}
            </select>
          </div>
          <textarea placeholder={messagePlaceholder} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all mb-4" />
          <button className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>{submitCta}</button>
        </motion.div>
      </div>
    </section>
  );
}

export default function ClothesBale({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Bale Types", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Contents", href: "#" },
            { label: "Order Now", href: "#" },
          ],
          cta: { label: "Order Now", href: "#" },
        },
        newsletter: {
          title: "Get Bale Alerts",
          subtitle: "New shipments, price drops, and exclusive deals delivered to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Premium graded clothing bales sourced globally. Quality you can trust, prices that work for you.",
          groups: [
            { title: "Products", links: ["Grade A", "Grade B", "Grade C", "Special Orders", "Pricing"] },
            { title: "Support", links: ["Shipping Info", "Customs Guide", "FAQ", "Track Order", "Contact"] },
            { title: "Company", links: ["About Us", "Sourcing", "Careers", "Blog", "Partners"] },
          ],
          socials: ["Instagram", "Facebook", "LinkedIn"],
          copyright: "\u00A9 2026 BaleSource. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <BaleTypesSection category={category.slug} variantId={variant.id} />
      <PricingTable category={category.slug} variantId={variant.id} />
      <ContentsPreview category={category.slug} variantId={variant.id} />
      <OrderForm category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("wholesale", "clothes-bale", ClothesBale);
