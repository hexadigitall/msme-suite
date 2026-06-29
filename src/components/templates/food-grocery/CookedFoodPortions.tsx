import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const menuGradients = ["from-red-100 to-orange-50", "from-amber-100 to-yellow-50", "from-rose-100 to-pink-50", "from-green-100 to-lime-50", "from-orange-100 to-amber-50", "from-stone-100 to-amber-50"];
const sizeGradients = ["from-orange-100 to-amber-50", "from-amber-100 to-yellow-50", "from-yellow-100 to-orange-50", "from-orange-100 to-red-50"];
const zoneGradients = ["from-orange-100 to-amber-50", "from-amber-100 to-yellow-50", "from-yellow-100 to-orange-50", "from-orange-100 to-rose-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Home-Cooked — Delivered";
  const headline = hero?.headline as string ?? "Freshly Cooked Ready to Eat";
  const description = hero?.description as string ?? "Wholesome, home-style meals cooked fresh daily and delivered in portion sizes that suit your appetite.";
  const primaryCta = hero?.primaryCta as string ?? "View Today's Menu";
  const secondaryCta = hero?.secondaryCta as string ?? "How It Works";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-orange-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-orange-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-orange-400">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-orange-400 hover:bg-orange-500 transition-all shadow-lg shadow-orange-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-orange-600 border border-orange-200 hover:border-orange-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange-100 via-rose-50 to-amber-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-orange-200 via-rose-100 to-amber-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🍲</div>
                  <p className="text-orange-700 font-medium">Home Cooking</p>
                  <p className="text-orange-500 text-xs mt-1">cooked fresh · portion perfect</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DailyMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.dailyMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Today's Selection";
  const items = section?.items as Array<{ name: string; price: string; description: string; badge?: string }> ?? [
    { name: "Butter Chicken", price: "$12.99", description: "Creamy tomato curry with tender chicken", badge: "Today" },
    { name: "Vegetable Biryani", price: "$10.99", description: "Fragrant basmati rice with seasonal veggies", badge: "Today" },
    { name: "Grilled Salmon", price: "$15.99", description: "Herb-crusted salmon with lemon butter sauce", badge: "Today" },
    { name: "Pasta Primavera", price: "$11.49", description: "Fresh vegetables in a garlic olive oil sauce", badge: "Today" },
    { name: "Miso Ramen", price: "$13.49", description: "Rich miso broth with noodles and soft egg", badge: "Today" },
    { name: "Beef Stir Fry", price: "$14.49", description: "Sliced beef with wok-fried vegetables", badge: "Today" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-2 block">Daily Menu</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-orange-600 hover:text-orange-700 transition-colors">Full Menu →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((m: { name: string; price: string; description: string; badge?: string }, i: number) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${menuGradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{m.badge ?? "Today"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{m.name}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{m.description}</p>
              <p className="text-sm font-medium text-orange-500 mt-1">{m.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortionSizes({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portionSizes as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Choose Your Size";
  const sizes = section?.sizes as Array<{ name: string; serves: string; cals: string; price: string }> ?? [
    { name: "Regular", serves: "1 person", cals: "450-550", price: "Standard" },
    { name: "Large", serves: "1-2 people", cals: "650-800", price: "+$3.00" },
    { name: "Family", serves: "3-4 people", cals: "1300-1600", price: "+$8.00" },
    { name: "Party", serves: "6-8 people", cals: "2600-3200", price: "+$15.00" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-2 block">Portion Sizes</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sizes.map((s: { name: string; serves: string; cals: string; price: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sizeGradients[i]} p-6 text-center`}>
              <h3 className="text-base font-semibold text-gray-900">{s.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{s.serves}</p>
              <div className="mt-3 space-y-1">
                <p className="text-xs text-gray-400">{s.cals} cal</p>
                <p className="text-sm font-medium text-orange-500">{s.price}</p>
              </div>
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
  const [order, setOrder] = useState("");
  const content = getContent(category, variantId);
  const section = content?.orderForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Order Your Meals";
  const namePlaceholder = section?.namePlaceholder as string ?? "Full Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Email Address";
  const messagePlaceholder = section?.messagePlaceholder as string ?? "What would you like to order? Include items, portion sizes, and delivery date.";
  const submitCta = section?.submitCta as string ?? "Submit Order";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-2 block">Place an Order</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="max-w-lg mx-auto">
          <div className="space-y-4">
            <input type="text" placeholder={namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-300/30 focus:border-orange-300 transition-all" />
            <input type="email" placeholder={emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-300/30 focus:border-orange-300 transition-all" />
            <textarea placeholder={messagePlaceholder} value={order} onChange={(e) => setOrder(e.target.value)} rows={4} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-300/30 focus:border-orange-300 transition-all resize-none" />
            <button className="w-full px-8 py-3.5 rounded-xl text-sm font-medium text-white bg-orange-400 hover:bg-orange-500 transition-all">{submitCta}</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DeliveryZones({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryZones as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "We Deliver to You";
  const zones = section?.zones as Array<{ name: string; radius: string; fee: string; eta: string }> ?? [
    { name: "Downtown", radius: "0-5 mi", fee: "Free", eta: "30-45 min" },
    { name: "Urban", radius: "5-10 mi", fee: "$2.99", eta: "45-60 min" },
    { name: "Suburban", radius: "10-20 mi", fee: "$5.99", eta: "60-90 min" },
    { name: "Extended", radius: "20-35 mi", fee: "$9.99", eta: "90-120 min" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-2 block">Delivery Zones</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {zones.map((z: { name: string; radius: string; fee: string; eta: string }, i: number) => (
            <motion.div key={z.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${zoneGradients[i]} p-6 text-center`}>
              <h3 className="text-base font-semibold text-gray-900">{z.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{z.radius}</p>
              <div className="mt-4 space-y-1">
                <p className="text-sm font-medium text-orange-500">{z.fee}</p>
                <p className="text-xs text-gray-500">{z.eta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CookedFoodPortions({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Menu", href: "#" },
            { label: "Portions", href: "#" },
            { label: "Order", href: "#" },
            { label: "Delivery", href: "#" },
          ],
        },
        newsletter: {
          title: "Weekly Menu Alert",
          subtitle: "Get the weekly menu preview, chef's specials, and exclusive offers.",
          placeholder: "Your email",
        },
        footer: {
          description: "Home-style cooked meals delivered fresh. No shortcuts, just good food.",
          groups: [
            { title: "Menu", links: ["Today's Menu", "Weekly Preview", "Catering", "Seasonal"] },
            { title: "Order", links: ["How It Works", "Portion Sizes", "Pricing", "Gift Cards"] },
            { title: "Support", links: ["Delivery Zones", "FAQ", "Contact", "Feedback"] },
          ],
          socials: ["Instagram", "Facebook", "Twitter"],
          copyright: "© 2026 CookedFresh. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <DailyMenu category={category.slug} variantId={variant.id} />
      <PortionSizes category={category.slug} variantId={variant.id} />
      <OrderForm category={category.slug} variantId={variant.id} />
      <DeliveryZones category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("food-grocery", "cooked-food", CookedFoodPortions);
