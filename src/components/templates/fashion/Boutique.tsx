import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Made by Hand, Worn with Heart";
  const description = hero?.description as string ?? "Small-batch pieces crafted in collaboration with independent artisans from around the world. Each stitch tells a story.";
  const primaryCta = hero?.primaryCta as string ?? "Shop the Collection";
  const secondaryCta = hero?.secondaryCta as string ?? "Meet the Makers";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-orange-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-6">
              {["✦", "✦", "✦", "✦", "✦"].map((s, i) => (
                <span key={i} className="text-orange-300 text-sm">{s}</span>
              ))}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline.split(",")[0]},
              <br />
              <span className="text-orange-400">{headline.split(",")[1]?.trim() ?? "Worn with Heart"}</span>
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
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-orange-200 via-amber-100 to-rose-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🧵</div>
                  <p className="text-orange-700 font-medium">Handcrafted</p>
                  <p className="text-orange-500 text-xs mt-1">with love · in limited batches</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Makers({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.makers as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Our Makers";
  const makers = section?.items as Array<{ name: string; origin: string }> ?? [
    { name: "Weaver's Studio", origin: "Rajasthan, India" },
    { name: "Cerro Tan", origin: "Oaxaca, Mexico" },
    { name: "Nordic Wool", origin: "Gotland, Sweden" },
    { name: "Silk Road", origin: "Uzbekistan" },
  ];
  const gradients = ["from-orange-100 to-amber-50", "from-rose-100 to-orange-50", "from-stone-100 to-amber-50", "from-amber-100 to-yellow-50"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-2 block">The Artisans</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-orange-500 hover:text-orange-600 transition-colors">Meet All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {makers.map((m, i) => (
            <motion.a key={m.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group block text-center">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${gradients[i]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/60 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">{["🧶", "🎨", "🧣", "🧵"][i]}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{m.name}</h3>
              <p className="text-xs text-gray-400">{m.origin}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productGrid as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "New Arrivals";
  const subtitle = section?.subtitle as string ?? "Handpicked pieces, fresh from the workshop";
  const products = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Handwoven Scarf", price: "$89" },
    { name: "Embroidered Blouse", price: "$165" },
    { name: "Wool Blend Poncho", price: "$195" },
    { name: "Block Print Dress", price: "$145" },
    { name: "Linen Tote Bag", price: "$55" },
    { name: "Beaded Earrings", price: "$42" },
  ];
  const gradients = ["from-orange-100 to-amber-50", "from-rose-100 to-orange-50", "from-stone-100 to-amber-50", "from-amber-100 to-yellow-50", "from-orange-50 to-amber-50", "from-rose-100 to-pink-50"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-orange-500 hover:text-orange-600 transition-colors">Shop All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${gradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">Artisan</span>
                <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/60 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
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

function Story({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.story as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "We believe in the beauty of imperfect perfection";
  const description = section?.description as string ?? "Every piece in our collection tells a story — of the hands that made it, the traditions that inspired it, and the moments it will accompany.";
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-4 block">Our Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] mb-6">
            {heading.split(",")[0]},
            <br />
            <span className="text-orange-400">{heading.split(",")[1]?.trim() ?? "imperfect perfection"}</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

function Workshop({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.workshop as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Join a Workshop";
  const description = section?.description as string ?? "Learn traditional crafting techniques from our artisans";
  const cta = section?.cta as string ?? "View Schedule";
  return (
    <section className="py-16 bg-orange-50 border-y border-orange-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{heading}</h3>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-orange-400 hover:bg-orange-500 transition-all">
            {cta}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Boutique({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "New", href: "#" },
            { label: "Shop", href: "#" },
            { label: "Our Story", href: "#" },
            { label: "Journal", href: "#" },
          ],
          cart: true,
        },
        newsletter: {
          title: "The Maker's Journal",
          subtitle: "Stories from the workshop, new arrivals, and early access to limited drops.",
        },
        footer: {
          description: "Handcrafted goods from artisans around the world.",
          groups: [
            { title: "Shop", links: ["New Arrivals", "Clothing", "Accessories", "Home"] },
            { title: "Our World", links: ["Our Story", "Meet the Makers", "Workshops", "Journal"] },
            { title: "Support", links: ["Shipping", "Returns", "Size Guide", "Contact"] },
          ],
          socials: ["Instagram", "Pinterest", "TikTok"],
          copyright: "© 2026 Boutique. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Makers category={category.slug} variantId={variant.id} />
      <ProductGrid category={category.slug} variantId={variant.id} />
      <Story category={category.slug} variantId={variant.id} />
      <Workshop category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("fashion", "boutique", Boutique);
