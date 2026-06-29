import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

function useCountdown(target: string) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    function calc() {
      const diff = Math.max(0, new Date(target).getTime() - Date.now());
      setTimeLeft({
        h: Math.floor(diff / (1000 * 60 * 60)),
        m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [target]);
  return timeLeft;
}

function TimeBlock({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl md:text-3xl font-bold text-white tabular-nums">{String(value).padStart(2, "0")}</span>
      <span className="text-[10px] text-white/40 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function StockBar({ remaining, total }: { remaining: number; total: number }) {
  const pct = (remaining / total) * 100;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-white/60">{remaining} remaining</span>
        <span className="text-white/40">{Math.round(pct)}% gone</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: "100%" }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
        />
      </div>
    </div>
  );
}

function UrgencyBar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.urgencyBar as Record<string, unknown> | undefined;
  const text = section?.text as string ?? "Flash Sale ends in 2 hours!";
  const subtitle = section?.subtitle as string ?? "Up to 70% off limited stock";
  return (
    <div className="relative z-40 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white py-2">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-2 text-xs md:text-sm">
        <span className="animate-pulse">⚡</span>
        <span className="font-medium">{text}</span>
        <span className="hidden sm:inline text-white/70">— {subtitle}</span>
      </div>
    </div>
  );
}

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Limited Time Event";
  const description = hero?.description as string ?? "Massive discounts on top brands for the next 2 hours. Once they're gone, they're gone.";
  const primaryCta = hero?.primaryCta as string ?? "Shop Flash Deals";
  const secondaryCta = hero?.secondaryCta as string ?? "View Categories";
  const { h, m, s } = useCountdown(new Date(Date.now() + 7200000).toISOString());
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-600/10 via-transparent to-amber-600/10" />
      <div className="absolute top-1/3 -left-40 w-[30rem] h-[30rem] rounded-full bg-rose-500/10 blur-[150px]" />
      <div className="absolute bottom-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-amber-500/10 blur-[150px]" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-28">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
            {badge}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-3">
            <span className="text-white">Flash</span>{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-amber-300 to-yellow-300">Sale</span>
          </h1>
          <p className="text-base text-white/40 mb-8 max-w-lg mx-auto">
            {description}
          </p>
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-8">
            <div className="flex items-center gap-3 md:gap-5 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur">
              <TimeBlock label="Hours" value={h} />
              <span className="text-2xl text-white/20 font-light">:</span>
              <TimeBlock label="Minutes" value={m} />
              <span className="text-2xl text-white/20 font-light">:</span>
              <TimeBlock label="Seconds" value={s} />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 transition-all shadow-lg shadow-rose-500/25">
              {primaryCta}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </a>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/60 border border-white/10 hover:border-white/20 hover:text-white/80 transition-all">
              {secondaryCta}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DealCategories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.dealCategories as Record<string, unknown> | undefined;
  const cats = section?.items as string[] ?? ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Accessories", "Kids", "Books"];
  return (
    <section className="py-8 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {cats.map((c) => (
            <button key={c} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium bg-white/5 text-white/50 hover:bg-rose-500/20 hover:text-rose-300 transition-colors border border-white/10">
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlashDeals({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.flashDeals as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Flash Deals";
  const subtitle = section?.subtitle as string ?? "Limited stock. Prices drop until they're gone.";
  const deals = section?.items as Array<{ name: string; price: string; original: string; discount: string; remaining: number; total: number }> ?? [
    { name: "Wireless Earbuds Pro", price: "$49", original: "$149", discount: "67%", remaining: 23, total: 80 },
    { name: "Smart Watch Series X", price: "$99", original: "$299", discount: "67%", remaining: 15, total: 60 },
    { name: "Bluetooth Speaker", price: "$29", original: "$79", discount: "63%", remaining: 38, total: 100 },
    { name: "Noise-Canceling Headphones", price: "$79", original: "$249", discount: "68%", remaining: 12, total: 45 },
    { name: "Portable Charger 20k", price: "$19", original: "$49", discount: "61%", remaining: 45, total: 120 },
    { name: "Wireless Charging Pad", price: "$14", original: "$39", discount: "64%", remaining: 52, total: 150 },
    { name: "Fitness Tracker Pro", price: "$39", original: "$119", discount: "67%", remaining: 28, total: 70 },
    { name: "Mini Projector", price: "$69", original: "$199", discount: "65%", remaining: 8, total: 30 },
    { name: "Mechanical Keyboard", price: "$44", original: "$129", discount: "66%", remaining: 19, total: 55 },
    { name: "Webcam 4K", price: "$34", original: "$99", discount: "66%", remaining: 31, total: 90 },
    { name: "Smart Plug 4-Pack", price: "$24", original: "$69", discount: "65%", remaining: 41, total: 110 },
    { name: "Laptop Stand Adjustable", price: "$29", original: "$79", discount: "63%", remaining: 36, total: 85 },
  ];
  const dealColors = [
    "from-rose-500/20 to-amber-500/10",
    "from-amber-500/20 to-rose-500/10",
    "from-pink-500/20 to-rose-500/10",
    "from-violet-500/20 to-rose-500/10",
    "from-orange-500/20 to-amber-500/10",
    "from-rose-500/15 to-pink-500/10",
    "from-amber-500/15 to-orange-500/10",
    "from-red-500/20 to-rose-500/10",
    "from-rose-500/20 to-violet-500/10",
    "from-amber-500/20 to-pink-500/10",
    "from-orange-500/15 to-rose-500/10",
    "from-rose-500/20 to-red-500/10",
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">{heading}</h2>
            <p className="text-white/30 mt-1 text-sm">{subtitle}</p>
          </div>
          <a href="#" className="text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {deals.map((deal, i) => (
            <motion.a
              key={deal.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="group block bg-white/[0.03] rounded-xl border border-white/[0.06] overflow-hidden hover:border-rose-500/20 transition-all"
            >
              <div className={`aspect-square bg-gradient-to-br ${dealColors[i]} relative`}>
                <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-rose-500 text-white text-[10px] font-bold">
                  -{deal.discount}
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <StockBar remaining={deal.remaining} total={deal.total} />
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-medium text-white/90 truncate">{deal.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-base font-bold text-rose-400">{deal.price}</span>
                  <span className="text-xs text-white/30 line-through">{deal.original}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BundleOffer({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bundleOffer as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Bundle & Save";
  const title = section?.title as string ?? "Tech Starter Bundle";
  const description = section?.description as string ?? "Get the Earbuds Pro + Charger + Case for one unbeatable price.";
  const price = section?.price as string ?? "$69";
  const originalPrice = section?.originalPrice as string ?? "$237";
  const cta = section?.cta as string ?? "Get the Bundle";
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-rose-600/20 via-amber-600/10 to-rose-600/20 border border-white/[0.06] p-8 md:p-12 text-center"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-rose-500/5 blur-[100px]" />
          <div className="relative">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-medium mb-4">{badge}</span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {title}
            </h3>
            <p className="text-white/40 text-sm mb-6 max-w-md mx-auto">
              {description}
            </p>
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-4xl font-bold text-white">{price}</span>
              <span className="text-lg text-white/30 line-through">{originalPrice}</span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium">Save 71%</span>
            </div>
            <a href="#" className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 transition-all shadow-lg shadow-rose-500/20">
              {cta}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function FlashSale({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <>
      <UrgencyBar category={category.slug} variantId={variant.id} />
      <BoldArchetype
        variant={variant}
        category={category}
        config={{
          nav: {
            links: [
              { label: "Deals", href: "#" },
              { label: "Categories", href: "#" },
              { label: "Sell", href: "#" },
            ],
            search: false,
            cart: true,
          },
          newsletter: {
            title: "Never Miss a Flash Sale",
            subtitle: "Join 50k+ subscribers and get notified of every flash sale before anyone else.",
          },
          footer: {
            description: "The ultimate destination for time-limited deals on top brands and electronics.",
            groups: [
              { title: "Deals", links: ["Flash Sale", "Categories", "Bundle Offers", "Clearance"] },
              { title: "Support", links: ["Help Center", "Shipping Info", "Returns", "Contact"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Blog"] },
            ],
            socials: ["Privacy", "Terms"],
            copyright: "© 2026 FlashSale. All rights reserved.",
          },
        }}
      >
        <Hero category={category.slug} variantId={variant.id} />
        <DealCategories category={category.slug} variantId={variant.id} />
        <FlashDeals category={category.slug} variantId={variant.id} />
        <BundleOffer category={category.slug} variantId={variant.id} />
      </BoldArchetype>
    </>
  );
}

registerTemplate("ecommerce", "flash", FlashSale);
