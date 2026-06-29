import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const galleryGradients = ["from-amber-100 to-yellow-50", "from-orange-100 to-amber-50", "from-pink-100 to-rose-50", "from-amber-100 to-orange-50", "from-yellow-100 to-amber-50", "from-rose-100 to-pink-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Artisan Bakery — Since 1985";
  const headline = hero?.headline as string ?? "Baked Fresh Daily with Love";
  const description = hero?.description as string ?? "Flaky pastries, artisan breads, and custom celebration cakes made from scratch using time-honored recipes.";
  const primaryCta = hero?.primaryCta as string ?? "Order Online";
  const secondaryCta = hero?.secondaryCta as string ?? "Custom Orders";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-amber-400">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-amber-400 hover:bg-amber-500 transition-all shadow-lg shadow-amber-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-600 border border-amber-200 hover:border-amber-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-amber-200 via-orange-100 to-yellow-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🥐</div>
                  <p className="text-amber-700 font-medium">Artisan Bakery</p>
                  <p className="text-amber-500 text-xs mt-1">baked fresh · made from scratch</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Gallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.gallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Baked Goods";
  const items = section?.items as Array<{ name: string; badge?: string }> ?? [
    { name: "Croissant", badge: "Featured" },
    { name: "Sourdough Loaf", badge: "Featured" },
    { name: "Fruit Tart", badge: "Featured" },
    { name: "Cinnamon Roll", badge: "Featured" },
    { name: "Baguette", badge: "Featured" },
    { name: "Celebration Cake", badge: "Featured" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-2 block">Gallery</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((g: { name: string; badge?: string }, i: number) => (
            <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${galleryGradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{g.badge ?? "Featured"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{g.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomOrders({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.customOrders as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Made Just for You";
  const subtitle = section?.subtitle as string ?? "Wedding cakes, party platters, corporate gifts — we make it special";
  const items = section?.items as Array<{ title: string; description: string }> ?? [
    { title: "Celebration Cakes", description: "Custom designed cakes for birthdays, weddings, and anniversaries" },
    { title: "Pastry Platters", description: "Assorted platters for events, offices, and gatherings" },
    { title: "Bread Subscriptions", description: "Weekly or bi-weekly artisan bread deliveries" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-2 block">Custom Orders</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {items.map((o: { title: string; description: string }, i: number) => (
            <motion.div key={o.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="text-center p-6 rounded-2xl bg-amber-50">
              <h3 className="text-base font-semibold text-gray-900">{o.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{o.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeeklySpecials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.weeklySpecials as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Weekly Special";
  const heading = section?.heading as string ?? "This Week's Feature";
  const description = section?.description as string ?? "Honey & Almond Croissant — $3.99 (reg. $5.50)";
  const cta = section?.cta as string ?? "Order Now";
  return (
    <section className="py-16 bg-amber-50 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">{badge}</span>
            <h3 className="text-xl font-bold text-gray-900">{heading}</h3>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-amber-400 hover:bg-amber-500 transition-all">
            {cta}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function DeliveryInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryInfo as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ title: string; description: string }> ?? [
    { title: "Local Delivery", description: "Free delivery within 10 miles on orders over $25" },
    { title: "Nationwide Shipping", description: "Carefully packed pastries shipped overnight" },
    { title: "Pickup Available", description: "Order online and pick up at our bakery counter" },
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

export default function PastryBakery({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Gallery", href: "#" },
            { label: "Custom Orders", href: "#" },
            { label: "Specials", href: "#" },
            { label: "Delivery", href: "#" },
          ],
        },
        newsletter: {
          title: "The Baker's Note",
          subtitle: "Weekly specials, new recipes, and behind-the-scenes from our bakery.",
          placeholder: "Your email",
        },
        footer: {
          description: "Artisan bakery serving fresh pastries, breads, and custom cakes since 1985.",
          groups: [
            { title: "Bakery", links: ["Pastries", "Breads", "Cakes", "Seasonal"] },
            { title: "Services", links: ["Custom Orders", "Catering", "Subscriptions", "Gift Cards"] },
            { title: "Visit", links: ["Our Location", "Hours", "Contact", "Careers"] },
          ],
          socials: ["Instagram", "Facebook", "Pinterest"],
          copyright: "© 2026 Golden Crust Bakery. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Gallery category={category.slug} variantId={variant.id} />
      <CustomOrders category={category.slug} variantId={variant.id} />
      <WeeklySpecials category={category.slug} variantId={variant.id} />
      <DeliveryInfo category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("food-grocery", "bakery", PastryBakery);
