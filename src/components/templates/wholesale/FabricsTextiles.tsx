import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const accent = "#8b5cf6";
const accentBg = "rgba(139, 92, 246, 0.1)";

const fabricCatGradients = ["from-violet-100 to-purple-100", "from-purple-100 to-fuchsia-100", "from-violet-50 to-indigo-100", "from-purple-50 to-violet-100", "from-indigo-100 to-violet-100", "from-fuchsia-100 to-purple-100"];
const swatchGradients = ["from-violet-200 to-purple-200", "from-purple-200 to-fuchsia-200", "from-indigo-200 to-violet-200", "from-purple-100 to-violet-200"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Premium Textile Supplier";
  const headline = hero?.headline as string ?? "The Finest Materials for Your Craft";
  const description = hero?.description as string ?? "Premium fabrics by the yard — cotton, silk, wool, linen, and more. Order swatches before you buy in bulk.";
  const primaryCta = hero?.primaryCta as string ?? "Browse Fabrics";
  const secondaryCta = hero?.secondaryCta as string ?? "Order Swatches";
  const tags = hero?.tags as string[] ?? ["200+ Fabrics", "Swatch Available", "Bulk Discounts"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-violet-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100 via-transparent to-transparent" />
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-600">{lastWord}</span>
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
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-violet-100 via-white to-purple-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-200 via-violet-50 to-purple-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-violet-300 via-violet-200 to-purple-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                  </div>
                  <p className="text-violet-800 font-medium text-sm">Premium Quality</p>
                  <p className="text-violet-600 text-xs mt-1">Fabric Collection</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold" style={{ color: accent }}>TEXTILE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FabricCategories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.fabricCategories as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Fabric Categories";
  const title = section?.title as string ?? "Find Your Perfect Fabric";
  const description = section?.description as string ?? "Curated by type, quality, and application";
  const viewAllText = section?.viewAllText as string ?? "View All →";
  const items = section?.items as Array<{ name: string; desc: string; types: string }> ?? [
    { name: "Cotton", desc: "Breathable, versatile everyday fabric", types: "12 varieties" },
    { name: "Silk", desc: "Luxurious, smooth, natural sheen", types: "8 varieties" },
    { name: "Wool", desc: "Warm, durable, premium quality", types: "10 varieties" },
    { name: "Linen", desc: "Lightweight, crisp, eco-friendly", types: "6 varieties" },
    { name: "Polyester", desc: "Durable, wrinkle-resistant blends", types: "14 varieties" },
    { name: "Blends", desc: "Custom blends for specific needs", types: "9 varieties" },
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
          {items.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`p-6 rounded-2xl bg-gradient-to-br ${fabricCatGradients[i % fabricCatGradients.length]} border border-gray-200/50`}>
              <h3 className="text-lg font-semibold text-gray-900">{f.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
              <div className="mt-3 pt-3 border-t border-gray-200/50 flex items-center justify-between">
                <span className="text-xs text-gray-500">{f.types}</span>
                <span className="text-xs font-medium transition-colors" style={{ color: accent }}>Browse →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricePerYard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricePerYard as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Pricing";
  const title = section?.title as string ?? "Price Per Yard";
  const description = section?.description as string ?? "Competitive wholesale pricing on all our fabrics";
  const headers = section?.headers as string[] ?? ["Fabric", "Price / Yard", "Width", "Min Order"];
  const items = section?.items as Array<{ name: string; price: string; width: string; moq: string }> ?? [
    { name: "Cotton Poplin", price: "$4.50", width: "44\u2033", moq: "10 yds" },
    { name: "Silk Chiffon", price: "$12.00", width: "54\u2033", moq: "5 yds" },
    { name: "Merino Wool", price: "$18.50", width: "58\u2033", moq: "5 yds" },
    { name: "Belgian Linen", price: "$14.00", width: "54\u2033", moq: "10 yds" },
    { name: "Polyester Crepe", price: "$3.80", width: "44\u2033", moq: "20 yds" },
    { name: "Cotton-Linen Blend", price: "$8.50", width: "54\u2033", moq: "10 yds" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="max-w-4xl mx-auto overflow-x-auto">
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
                <tr key={r.name} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900 font-medium">{r.name}</td>
                  <td className="py-3 px-4 font-semibold" style={{ color: accent }}>{r.price}</td>
                  <td className="py-3 px-4 text-gray-600">{r.width}</td>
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

function SwatchOrdering({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.swatchOrdering as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Swatches";
  const title = section?.title as string ?? "Feel Before You Buy";
  const description = section?.description as string ?? "Order swatch packs to experience the texture, weight, and color of our fabrics before committing to a bulk order.";
  const cta = section?.cta as string ?? "Order Swatch Packs";
  const features = section?.features as string[] ?? ["Free swatch delivery", "Up to 10 swatches per pack", "Color-accurate samples", "Easy online ordering"];
  const items = section?.items as Array<{ name: string; items: string }> ?? [
    { name: "Cotton Pack", items: "10 swatches" },
    { name: "Silk Pack", items: "8 swatches" },
    { name: "Wool Pack", items: "10 swatches" },
    { name: "Linen Pack", items: "6 swatches" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            <ul className="space-y-3 mb-8">
              {features.map((item: string) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color: accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>{cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-2 gap-4">
            {items.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 + 0.1 }} whileHover={{ y: -4 }} className={`p-5 rounded-2xl bg-gradient-to-br ${swatchGradients[i % swatchGradients.length]} border border-gray-200/50`}>
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <p className="text-xs text-gray-600">{s.items}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BulkDiscounts({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bulkDiscounts as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Bulk Discounts";
  const title = section?.title as string ?? "Save More on Volume";
  const description = section?.description as string ?? "Automatic discounts applied at every tier";
  const tiers = section?.tiers as Array<{ tier: string; qty: string; discount: string; badge: string }> ?? [
    { tier: "Standard", qty: "10\u201350 yds", discount: "\u2014", badge: "" },
    { tier: "Volume", qty: "51\u2013200 yds", discount: "10% off", badge: "Popular" },
    { tier: "Wholesale", qty: "201\u20131000 yds", discount: "18% off", badge: "Best Value" },
    { tier: "Enterprise", qty: "1000+ yds", discount: "Custom pricing", badge: "Contact Us" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase font-semibold mb-2 block" style={{ color: accent }}>{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tiers.map((t, i) => (
            <motion.div key={t.tier} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm relative">
              {t.badge && <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: accent }}>{t.badge}</span>}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{t.tier}</h3>
              <p className="text-sm text-gray-500 mb-3">{t.qty}</p>
              <div className="pt-3 border-t border-gray-100">
                <span className="text-base font-bold" style={{ color: accent }}>{t.discount}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FabricsTextiles({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Fabrics", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Swatches", href: "#" },
            { label: "Bulk Deals", href: "#" },
          ],
          cta: { label: "Order Swatches", href: "#" },
        },
        newsletter: {
          title: "Stay Inspired",
          subtitle: "New arrivals, textile trends, and exclusive offers delivered to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Premium textiles for creators, designers, and manufacturers worldwide.",
          groups: [
            { title: "Fabrics", links: ["Cotton", "Silk", "Wool", "Linen", "Blends"] },
            { title: "Support", links: ["Swatch Orders", "Shipping Info", "Returns", "FAQ", "Contact"] },
            { title: "Company", links: ["About Us", "Sustainability", "Careers", "Press", "Partners"] },
          ],
          socials: ["Instagram", "Pinterest", "LinkedIn"],
          copyright: "\u00A9 2026 FabricSource. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <FabricCategories category={category.slug} variantId={variant.id} />
      <PricePerYard category={category.slug} variantId={variant.id} />
      <SwatchOrdering category={category.slug} variantId={variant.id} />
      <BulkDiscounts category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("wholesale", "fabrics", FabricsTextiles);
