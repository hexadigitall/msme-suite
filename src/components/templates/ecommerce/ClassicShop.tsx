import { motion } from "framer-motion";
import { useState } from "react";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Spring Collection 2026";
  const description = hero?.description as string ?? "Curated essentials that transcend seasons. Quality fabrics, impeccable tailoring, and enduring style.";
  const primaryCta = hero?.primaryCta as string ?? "Shop Women";
  const secondaryCta = hero?.secondaryCta as string ?? "Shop Men";
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-amber-200/30 blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-orange-200/20 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 w-full pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 text-amber-700 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4 text-gray-900">
              Timeless
              <br />
              <span className="text-amber-600">Modern Classics</span>
            </h1>
            <p className="text-base text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-amber-600 hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20">
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-800 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100" />
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50" />
              </div>
              <div className="space-y-3 pt-8">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100" />
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-amber-100 to-orange-50" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Products({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.shopByCategory as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Shop by Category";
  const subtitle = section?.subtitle as string ?? "Explore our carefully curated collections";
  const categories = section?.categories as string[] ?? ["Women", "Men", "Kids", "Sale"];
  const products = section?.items as Array<{ name: string; price: string; badge: string | null }> ?? [
    { name: "Merino Wool Sweater", price: "$189", badge: "New" },
    { name: "Slim Fit Chinos", price: "$98", badge: null },
    { name: "Leather Crossbody", price: "$245", badge: "Best Seller" },
    { name: "Cashmere Blend Coat", price: "$450", badge: null },
    { name: "Oxford Button-Down", price: "$120", badge: "New" },
    { name: "Tailored Blazer", price: "$380", badge: null },
    { name: "Italian Loafers", price: "$295", badge: "Limited" },
    { name: "Silk Tie Set", price: "$85", badge: null },
  ];
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? "Women");
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 mt-1 text-sm">{subtitle}</p>
          </div>
          <div className="flex gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                  activeCategory === c
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group block"
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-gradient-to-br from-gray-100 to-amber-50 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                {p.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold text-amber-700 bg-amber-100 shadow-sm">
                    {p.badge}
                  </span>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-white via-white/80 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{p.name}</h3>
                      <p className="text-xs text-gray-500">{p.price}</p>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-amber-600 hover:bg-amber-500 flex items-center justify-center transition-colors shadow-sm">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.testimonials as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Trusted by Thousands";
  const subtitle = section?.subtitle as string ?? "Hear from our community of style-conscious customers";
  const testimonials = section?.items as Array<{ name: string; role: string; text: string }> ?? [
    { name: "Sarah K.", role: "Regular Customer", text: "Quality speaks for itself. Every piece feels thoughtfully crafted." },
    { name: "James M.", role: "Fashion Blogger", text: "My go-to for timeless staples. The tailoring is impeccable." },
    { name: "Emma L.", role: "Style Consultant", text: "ClassicShop delivers on style and durability every single time." },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 mt-1 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, s) => (
                  <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="text-sm font-medium text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.features as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ label: string; desc: string }> ?? [
    { label: "Free Shipping", desc: "On orders over $150" },
    { label: "Easy Returns", desc: "30-day hassle-free returns" },
    { label: "Secure Checkout", desc: "SSL encrypted payments" },
    { label: "Gift Wrapping", desc: "Complimentary premium wrapping" },
  ];
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 rounded bg-amber-400/40" />
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{item.label}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ClassicShop({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Women", href: "#" },
            { label: "Men", href: "#" },
            { label: "Kids", href: "#" },
            { label: "Sale", href: "#" },
          ],
          search: true,
          cart: true,
        },
        newsletter: {
          title: "Join the Classic Club",
          subtitle: "Subscribe for early access, exclusive drops, and 15% off your first order.",
        },
        footer: {
          description: "Timeless style, premium quality, exceptional service since 2018.",
          groups: [
            { title: "Shop", links: ["Women", "Men", "Kids", "Sale"] },
            { title: "Service", links: ["Shipping Info", "Returns & Exchanges", "Size Guide", "FAQ"] },
            { title: "About", links: ["Our Story", "Careers", "Sustainability", "Press"] },
          ],
          socials: ["Facebook", "Instagram", "Pinterest"],
          copyright: "© 2026 Classic Shop. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Products category={category.slug} variantId={variant.id} />
      <Testimonials category={category.slug} variantId={variant.id} />
      <Features category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("ecommerce", "classic", ClassicShop);
