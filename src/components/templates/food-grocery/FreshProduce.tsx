import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const seasonalGradients = ["from-red-100 to-orange-50", "from-green-100 to-lime-50", "from-orange-100 to-amber-50", "from-yellow-100 to-amber-50", "from-amber-100 to-yellow-50", "from-red-100 to-rose-50"];
const boxGradients = ["from-lime-100 to-green-50", "from-green-100 to-emerald-50", "from-emerald-100 to-teal-50"];
const partnerGradients = ["from-green-100 to-lime-50", "from-yellow-100 to-amber-50", "from-amber-100 to-green-50", "from-teal-100 to-green-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Farm-Fresh — Seasonal Produce";
  const headline = hero?.headline as string ?? "Taste the Season Nature's Best";
  const description = hero?.description as string ?? "Locally grown, vine-ripened produce harvested at peak freshness. From our farm partners to your kitchen.";
  const primaryCta = hero?.primaryCta as string ?? "See What's in Season";
  const secondaryCta = hero?.secondaryCta as string ?? "Our Farm Partners";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-lime-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-lime-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-lime-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-lime-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-lime-500 hover:bg-lime-600 transition-all shadow-lg shadow-lime-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-lime-600 border border-lime-200 hover:border-lime-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-lime-100 via-green-50 to-emerald-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-lime-200 via-green-100 to-emerald-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🥬</div>
                  <p className="text-lime-700 font-medium">Seasonal Produce</p>
                  <p className="text-lime-500 text-xs mt-1">locally grown · peak freshness</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SeasonalProduce({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.seasonalProduce as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What's in Season Now";
  const items = section?.items as Array<{ name: string; season: string }> ?? [
    { name: "Heirloom Tomatoes", season: "Summer" },
    { name: "Asparagus", season: "Spring" },
    { name: "Butternut Squash", season: "Fall" },
    { name: "Citrus Medley", season: "Winter" },
    { name: "Sweet Corn", season: "Summer" },
    { name: "Strawberries", season: "Spring" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-lime-500 mb-2 block">Seasonal Produce</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-lime-600 hover:text-lime-700 transition-colors">Seasonal Calendar →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((s: { name: string; season: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${seasonalGradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{s.season}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeeklyBoxes({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.weeklyBoxes as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Produce Box Subscriptions";
  const subtitle = section?.subtitle as string ?? "Fresh, seasonal produce delivered weekly or bi-weekly";
  const items = section?.items as Array<{ name: string; price: string; contents: string }> ?? [
    { name: "Starter Box", price: "$24.99", contents: "5-7 seasonal items" },
    { name: "Family Box", price: "$39.99", contents: "10-12 seasonal items" },
    { name: "Premium Box", price: "$54.99", contents: "15+ seasonal items + herbs" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-lime-500 mb-2 block">Weekly Boxes</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {items.map((b: { name: string; price: string; contents: string }, i: number) => (
            <motion.div key={b.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${boxGradients[i]} p-6 text-center`}>
              <h3 className="text-lg font-bold text-gray-900">{b.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{b.contents}</p>
              <div className="text-2xl font-bold text-lime-600 mt-4">{b.price}</div>
              <p className="text-xs text-gray-400 mt-1">per box</p>
              <button className="mt-4 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-lime-500 hover:bg-lime-600 transition-all">Subscribe</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderForm({ category, variantId }: { category: string; variantId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [preferences, setPreferences] = useState("");
  const content = getContent(category, variantId);
  const section = content?.orderForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Place Your Order";
  const namePlaceholder = section?.namePlaceholder as string ?? "Full Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Email Address";
  const messagePlaceholder = section?.messagePlaceholder as string ?? "Any preferences or special requests?";
  const submitCta = section?.submitCta as string ?? "Submit Order";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-lime-500 mb-2 block">Order</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="max-w-lg mx-auto">
          <div className="space-y-4">
            <input type="text" placeholder={namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime-300/30 focus:border-lime-300 transition-all" />
            <input type="email" placeholder={emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime-300/30 focus:border-lime-300 transition-all" />
            <textarea placeholder={messagePlaceholder} value={preferences} onChange={(e) => setPreferences(e.target.value)} rows={4} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-lime-300/30 focus:border-lime-300 transition-all resize-none" />
            <button className="w-full px-8 py-3.5 rounded-xl text-sm font-medium text-white bg-lime-500 hover:bg-lime-600 transition-all">{submitCta}</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FarmPartners({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.farmPartners as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Our Farm Partners";
  const items = section?.items as Array<{ name: string; location: string }> ?? [
    { name: "Green Valley Farm", location: "Sonoma, CA" },
    { name: "Sunrise Orchards", location: "Hood River, OR" },
    { name: "Heritage Acres", location: "Lancaster, PA" },
    { name: "Coastal Greens", location: "Monterey, CA" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-lime-500 mb-2 block">Our Partners</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-lime-600 hover:text-lime-700 transition-colors">All Partners →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p: { name: string; location: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${partnerGradients[i]} p-6 text-center`}>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{p.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FreshProduce({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Seasonal", href: "#" },
            { label: "Weekly Boxes", href: "#" },
            { label: "Order", href: "#" },
            { label: "Partners", href: "#" },
          ],
        },
        newsletter: {
          title: "Harvest Updates",
          subtitle: "Weekly availability alerts, farm stories, and seasonal recipes.",
          placeholder: "Your email",
        },
        footer: {
          description: "Connecting you with the freshest seasonal produce from local farm partners.",
          groups: [
            { title: "Produce", links: ["Seasonal", "Weekly Boxes", "All Products", "Recipes"] },
            { title: "Our Network", links: ["Farm Partners", "Our Story", "Sustainability", "Blog"] },
            { title: "Support", links: ["Delivery", "FAQ", "Contact", "Gift Cards"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter"],
          copyright: "© 2026 FreshRoots. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <SeasonalProduce category={category.slug} variantId={variant.id} />
      <WeeklyBoxes category={category.slug} variantId={variant.id} />
      <OrderForm category={category.slug} variantId={variant.id} />
      <FarmPartners category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("food-grocery", "fresh-produce", FreshProduce);
