import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const cardGradients = ["from-amber-100 to-yellow-50", "from-green-100 to-emerald-50", "from-red-100 to-orange-50", "from-yellow-100 to-amber-50", "from-stone-100 to-amber-50", "from-purple-100 to-rose-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Wholesale — Bulk Pricing";
  const headline = hero?.headline as string ?? "Bulk Foods Wholesale Prices";
  const description = hero?.description as string ?? "Restaurant supply, pantry staples, and specialty ingredients at wholesale pricing. Order by the case and save.";
  const primaryCta = hero?.primaryCta as string ?? "Browse Categories";
  const secondaryCta = hero?.secondaryCta as string ?? "Request Quote";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-emerald-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-emerald-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-600 border border-emerald-200 hover:border-emerald-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-green-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">📦</div>
                  <p className="text-emerald-700 font-medium">Bulk Supply</p>
                  <p className="text-emerald-500 text-xs mt-1">wholesale pricing · case quantities</p>
                </div>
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
  const heading = section?.heading as string ?? "Product Categories";
  const items = section?.items as Array<{ name: string; items: string }> ?? [
    { name: "Grains & Rice", items: "24 products" },
    { name: "Legumes & Beans", items: "18 products" },
    { name: "Spices & Seasonings", items: "36 products" },
    { name: "Cooking Oils", items: "12 products" },
    { name: "Flours & Mixes", items: "20 products" },
    { name: "Dried Fruits", items: "15 products" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Categories</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">All Products →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((c: { name: string; items: string }, i: number) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${cardGradients[i]} p-6 cursor-pointer`}>
              <h3 className="text-base font-semibold text-gray-900">{c.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{c.items}</p>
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
  const heading = section?.heading as string ?? "Volume Discount Tiers";
  const subtitle = section?.subtitle as string ?? "The more you order, the more you save";
  const tiers = section?.tiers as Array<{ range: string; discount: string; badge: string }> ?? [
    { range: "1 — 5 cases", discount: "0%", badge: "Standard" },
    { range: "6 — 15 cases", discount: "5%", badge: "Volume" },
    { range: "16 — 50 cases", discount: "10%", badge: "Wholesale" },
    { range: "50+ cases", discount: "15%", badge: "Enterprise" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Bulk Pricing</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiers.map((t: { range: string; discount: string; badge: string }, i: number) => (
              <motion.div key={t.range} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 p-5 text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold mb-3">{t.badge}</span>
                <div className="text-2xl font-bold text-emerald-500 mb-1">{t.discount}</div>
                <p className="text-xs text-gray-500">{t.range}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function OrderForm({ category, variantId }: { category: string; variantId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const content = getContent(category, variantId);
  const section = content?.orderForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Request a Bulk Quote";
  const namePlaceholder = section?.namePlaceholder as string ?? "Your Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Email Address";
  const messagePlaceholder = section?.messagePlaceholder as string ?? "Tell us what you need — products, quantities, delivery frequency";
  const submitCta = section?.submitCta as string ?? "Submit Inquiry";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Order Inquiry</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="max-w-lg mx-auto">
          <div className="space-y-4">
            <input type="text" placeholder={namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300/30 focus:border-emerald-300 transition-all" />
            <input type="email" placeholder={emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300/30 focus:border-emerald-300 transition-all" />
            <textarea placeholder={messagePlaceholder} value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300/30 focus:border-emerald-300 transition-all resize-none" />
            <button className="w-full px-8 py-3.5 rounded-xl text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 transition-all">{submitCta}</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DeliveryInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryInfo as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ title: string; description: string }> ?? [
    { title: "Free Freight", description: "On orders over $500 within the continental US" },
    { title: "Cold Chain", description: "Temperature-controlled shipping for perishables" },
    { title: "Scheduled Delivery", description: "Choose weekly, biweekly, or monthly recurring shipments" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

export default function BulkFoodSupply({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Categories", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Order", href: "#" },
            { label: "Delivery", href: "#" },
          ],
        },
        newsletter: {
          title: "Trade Updates",
          subtitle: "New products, seasonal specials, and industry insights for food businesses.",
          placeholder: "Your email",
        },
        footer: {
          description: "Wholesale foods and pantry staples for restaurants, cafes, and food businesses.",
          groups: [
            { title: "Products", links: ["Grains", "Spices", "Oils", "Flours"] },
            { title: "Pricing", links: ["Volume Tiers", "Request Quote", "Compare", "Specials"] },
            { title: "Support", links: ["Delivery Info", "FAQ", "Returns", "Contact"] },
          ],
          socials: ["Instagram", "LinkedIn", "Twitter"],
          copyright: "© 2026 BulkSupply. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CategoryCards category={category.slug} variantId={variant.id} />
      <BulkPricing category={category.slug} variantId={variant.id} />
      <OrderForm category={category.slug} variantId={variant.id} />
      <DeliveryInfo category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("food-grocery", "bulk-food", BulkFoodSupply);
