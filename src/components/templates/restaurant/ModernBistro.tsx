import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Now Open \u00B7 Daily 8am\u201310pm";
  const headline = hero?.headline as string ?? "Fresh Flavors, Modern Classics";
  const description = hero?.description as string ?? "Seasonal ingredients, reimagined dishes. An intimate dining experience where every plate tells a story.";
  const primaryCta = hero?.primaryCta as string ?? "View Our Menu";
  const secondaryCta = hero?.secondaryCta as string ?? "Reserve a Table";
  const features = hero?.features as string[] ?? ["Vegan Friendly", "Locally Sourced", "Award Winning"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-200/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-rose-400">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-rose-400 hover:bg-rose-500 transition-all shadow-lg shadow-rose-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-rose-600 border border-rose-200 hover:border-rose-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-6 mt-10">
                {features.map((t: string) => (
                  <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`aspect-square rounded-2xl bg-gradient-to-br ${["from-rose-100 to-pink-50", "from-rose-200 to-pink-100", "from-pink-100 to-rose-50", "from-rose-50 to-pink-100"][i]} flex items-center justify-center`}>
                  <span className="text-4xl">{["\uD83E\uDD57", "\uD83C\uDF5D", "\uD83C\uDF70", "\uD83C\uDF77"][i]}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MenuCategories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.menuCategories as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Explore Categories";
  const items = section?.items as Array<{ name: string; items: number; emoji?: string; gradient?: string }> ?? [
    { name: "Small Plates", items: 8, emoji: "\uD83E\uDD5F", gradient: "from-rose-50 to-pink-50" },
    { name: "Pasta & Grains", items: 6, emoji: "\uD83C\uDF5D", gradient: "from-rose-100 to-pink-100" },
    { name: "Main Courses", items: 9, emoji: "\uD83E\uDD69", gradient: "from-pink-50 to-rose-100" },
    { name: "Desserts", items: 5, emoji: "\uD83C\uDF70", gradient: "from-rose-100 to-pink-50" },
    { name: "Wine & Cocktails", items: 14, emoji: "\uD83C\uDF77", gradient: "from-pink-100 to-rose-100" },
    { name: "Coffee & Tea", items: 7, emoji: "\u2615", gradient: "from-rose-50 to-pink-100" },
  ];
  const defaultGradients = ["from-rose-50 to-pink-50", "from-rose-100 to-pink-100", "from-pink-50 to-rose-100", "from-rose-100 to-pink-50", "from-pink-100 to-rose-100", "from-rose-50 to-pink-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-400 mb-2 block">Our Menu</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-rose-500 hover:text-rose-600 transition-colors">Full Menu \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((c: { name: string; items: number; emoji?: string; gradient?: string }, i: number) => (
            <motion.a key={c.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group block">
              <div className={`relative aspect-[3/2] rounded-2xl bg-gradient-to-br ${c.gradient ?? defaultGradients[i]} p-6 flex flex-col justify-end`}>
                <span className="text-4xl mb-2">{c.emoji ?? "\uD83C\uDF7D\uFE0F"}</span>
                <h3 className="text-lg font-semibold text-gray-900">{c.name}</h3>
                <p className="text-xs text-gray-500">{c.items} items</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoodGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.foodGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "A Taste of What We Serve";
  const subtitle = section?.subtitle as string ?? "Every dish is a work of art";
  const items = section?.items as string[] ?? [
    "Roasted Beet Salad", "Truffle Mushroom Pasta", "Grilled Salmon",
    "Vanilla Panna Cotta", "Herb Crusted Rack of Lamb", "Citrus Tiramisu",
  ];
  const gradients = [
    "from-rose-200 to-pink-100",
    "from-rose-100 to-pink-200",
    "from-pink-100 to-rose-200",
    "from-rose-200 to-pink-200",
    "from-pink-200 to-rose-100",
    "from-rose-100 to-pink-100",
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-400 mb-2 block">Gallery</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((item: string, i: number) => (
            <motion.div key={item} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`group cursor-pointer aspect-[4/3] rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 flex items-end relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <h3 className="relative text-sm font-semibold text-gray-900">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OnlineReservations({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.reservations as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book Your Table";
  const description = section?.description as string ?? "Reserve your spot at Modern Bistro. We accommodate parties of all sizes for lunch, dinner, and private events.";
  const guestOptions = section?.guestOptions as string[] ?? ["2 Guests", "3 Guests", "4 Guests", "5+ Guests"];
  const location = section?.location as string ?? "123 Culinary Ave, Food District";
  const hours = section?.hours as string ?? "Open Mon\u2013Sun \u00B7 8am \u2013 10pm";
  const buttonText = section?.buttonText as string ?? "Find a Table";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-400 mb-2 block">Reservations</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{description}</p>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-300/30 focus:border-rose-300 transition-all" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-300/30 focus:border-rose-300 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-300/30 focus:border-rose-300 transition-all" />
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-300/30 focus:border-rose-300 transition-all">
                  {guestOptions.map((opt: string) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <button className="w-full py-3.5 rounded-xl text-sm font-medium text-white bg-rose-400 hover:bg-rose-500 transition-all shadow-lg shadow-rose-400/25">
                {buttonText}
              </button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">{'\uD83D\uDCCD'}</span>
                <p className="text-gray-900 font-semibold">{location}</p>
                <p className="text-gray-500 text-sm mt-1">{hours}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function ModernBistro({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Menu", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Reservations", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "Stay in the Know",
          subtitle: "Seasonal menus, exclusive events, and special offers \u2014 delivered to your inbox.",
        },
        footer: {
          description: "Fresh flavors, modern classics. Located in the heart of the food district.",
          groups: [
            { title: "Menu", links: ["Small Plates", "Main Courses", "Desserts", "Wine List"] },
            { title: "Visit", links: ["Reservations", "Private Dining", "Events", "Contact"] },
            { title: "Hours", links: ["Mon\u2013Thu: 8am\u20139pm", "Fri\u2013Sat: 8am\u201310pm", "Sunday: 9am\u20138pm"] },
          ],
          socials: ["Instagram", "Facebook", "Yelp"],
          copyright: "\u00A9 2026 Modern Bistro. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <MenuCategories category={category.slug} variantId={variant.id} />
      <FoodGallery category={category.slug} variantId={variant.id} />
      <OnlineReservations category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("restaurant", "modern-bistro", ModernBistro);
