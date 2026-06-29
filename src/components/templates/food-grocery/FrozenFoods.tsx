import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const productGradients = ["from-blue-100 to-indigo-50", "from-green-100 to-lime-50", "from-rose-100 to-pink-50", "from-orange-100 to-yellow-50", "from-stone-100 to-amber-50", "from-yellow-100 to-amber-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Premium Frozen Foods";
  const headline = hero?.headline as string ?? "Flash-Frozen Peak Freshness";
  const description = hero?.description as string ?? "Premium frozen fruits, vegetables, proteins, and prepared meals — flash-frozen at peak ripeness to lock in flavor and nutrition.";
  const primaryCta = hero?.primaryCta as string ?? "Shop All Products";
  const secondaryCta = hero?.secondaryCta as string ?? "Storage Guide";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-sky-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-sky-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-sky-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-sky-500 hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-sky-600 border border-sky-200 hover:border-sky-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">❄️</div>
                  <p className="text-sky-700 font-medium">Frozen Fresh</p>
                  <p className="text-sky-500 text-xs mt-1">flash-frozen · peak flavor</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productCatalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Frozen Range";
  const items = section?.items as Array<{ name: string; price: string; badge?: string }> ?? [
    { name: "Wild Blueberries", price: "$6.99/bag", badge: "Frozen" },
    { name: "Organic Spinach", price: "$4.49/bag", badge: "Frozen" },
    { name: "Atlantic Salmon", price: "$12.99/lb", badge: "Frozen" },
    { name: "Mixed Vegetables", price: "$5.49/bag", badge: "Frozen" },
    { name: "Chicken Breasts", price: "$9.99/lb", badge: "Frozen" },
    { name: "Mango Chunks", price: "$7.49/bag", badge: "Frozen" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Products</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">Full Catalog →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p: { name: string; price: string; badge?: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${productGradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{p.badge ?? "Frozen"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorageGuide({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.storageGuide as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "How to Store Frozen Foods";
  const subtitle = section?.subtitle as string ?? "Maximize freshness and minimize waste";
  const tips = section?.tips as Array<{ title: string; description: string }> ?? [
    { title: "Freezer Temp", description: "Keep at 0°F (-18°C) or below for optimal quality" },
    { title: "Shelf Life", description: "Fruits & veggies: 8-12 months. Meat: 4-12 months" },
    { title: "Packaging", description: "Keep sealed. Remove air for freezer burn prevention" },
    { title: "Thawing", description: "Overnight in fridge or use cold water method" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Storage Guide</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tips.map((t: { title: string; description: string }, i: number) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-900">{t.title}</h3>
              <p className="text-xs text-gray-500 mt-2">{t.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BulkPricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bulkPricing as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Volume Discounts";
  const tiers = section?.tiers as Array<{ range: string; discount: string; badge: string }> ?? [
    { range: "1-9 units", discount: "0%", badge: "Retail" },
    { range: "10-49 units", discount: "5%", badge: "Bulk" },
    { range: "50-199 units", discount: "10%", badge: "Wholesale" },
    { range: "200+ units", discount: "15%", badge: "Distributor" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Bulk Pricing</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiers.map((t: { range: string; discount: string; badge: string }, i: number) => (
              <motion.div key={t.range} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 p-5 text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-semibold mb-3">{t.badge}</span>
                <div className="text-2xl font-bold text-sky-500 mb-1">{t.discount}</div>
                <p className="text-xs text-gray-500">{t.range}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DeliveryInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "From Freezer to Freezer";
  const items = section?.items as Array<{ title: string; description: string }> ?? [
    { title: "Insulated Packaging", description: "Triple-layer insulation with dry ice keeps items frozen for 48+ hours" },
    { title: "Temperature Tracked", description: "Real-time temp monitoring from our freezer to your door" },
    { title: "Scheduled Delivery", description: "Choose your delivery window. We deliver 6 days a week." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Cold-Chain Delivery</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {items.map((d: { title: string; description: string }, i: number) => (
            <motion.div key={d.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="text-center p-6">
              <h3 className="text-base font-semibold text-gray-900">{d.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{d.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FrozenFoods({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Products", href: "#" },
            { label: "Storage Guide", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Delivery", href: "#" },
          ],
        },
        newsletter: {
          title: "Freezer-Friendly Tips",
          subtitle: "New product alerts, storage tips, and exclusive frozen food deals.",
          placeholder: "Your email",
        },
        footer: {
          description: "Premium frozen foods delivered with cold-chain reliability.",
          groups: [
            { title: "Products", links: ["Fruits", "Vegetables", "Proteins", "Meals"] },
            { title: "Learn", links: ["Storage Guide", "Recipes", "Quality Standards", "Blog"] },
            { title: "Support", links: ["Delivery", "Returns", "FAQ", "Contact"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter"],
          copyright: "© 2026 FrostBox. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ProductCatalog category={category.slug} variantId={variant.id} />
      <StorageGuide category={category.slug} variantId={variant.id} />
      <BulkPricing category={category.slug} variantId={variant.id} />
      <DeliveryInfo category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("food-grocery", "frozen-foods", FrozenFoods);
