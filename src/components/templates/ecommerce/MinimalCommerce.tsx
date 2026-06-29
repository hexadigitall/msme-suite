import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#34d399";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "New Collection 2026";
  const description = hero?.description as string ?? "Carefully curated essentials for everyday living. Clean design, premium materials — delivered to your door.";
  const primaryCta = hero?.primaryCta as string ?? "Shop the Collection";
  const secondaryCta = hero?.secondaryCta as string ?? "Browse Categories";
  const features = hero?.features as string[] ?? ["Free shipping", "Easy returns", "Secure checkout"];
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)`, backgroundSize: "24px 24px" }}
      />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-emerald-700 bg-emerald-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.95] mb-4">
              Minimal.
              <br />
              <span className="text-emerald-500">Effortless.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25"
                style={{ background: accent }}
              >
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-8 mt-10 text-sm text-gray-400">
              {features.map((f) => (
                <span key={f} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="relative"
          >
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-emerald-100 via-white to-emerald-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200 via-emerald-50 to-teal-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-emerald-300 via-emerald-200 to-teal-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <p className="text-emerald-800 font-medium text-sm">Premium Quality</p>
                  <p className="text-emerald-600 text-xs mt-1">Minimal Collection</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-16 h-16 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold text-emerald-600">NEW</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Categories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.categories as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Shop by Category";
  const subtitle = section?.subtitle as string ?? "Find exactly what you need";
  const items = section?.items as Array<{ name: string; count: string }> ?? [
    { name: "Women", count: "124 items" },
    { name: "Men", count: "98 items" },
    { name: "Accessories", count: "67 items" },
    { name: "Sale", count: "Up to 40% off" },
  ];
  const gradients = [
    "from-rose-100 to-pink-100",
    "from-blue-100 to-cyan-100",
    "from-amber-100 to-yellow-100",
    "from-emerald-100 to-teal-100",
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
          </div>
          <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            View All →
          </a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] block"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} group-hover:scale-105 transition-transform duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-semibold text-gray-900">{cat.name}</h3>
                <p className="text-sm text-gray-600">{cat.count}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i < count ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Products({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.featuredProducts as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Featured Products";
  const subtitle = section?.subtitle as string ?? "Our most-loved pieces";
  const products = section?.items as Array<{ name: string; price: string; rating: number; badge: string | null }> ?? [
    { name: "Wool Blend Coat", price: "$245", rating: 5, badge: "Best Seller" },
    { name: "Linen Shirt", price: "$89", rating: 4, badge: null },
    { name: "Leather Crossbody", price: "$165", rating: 5, badge: "New" },
    { name: "Cashmere Sweater", price: "$195", rating: 4, badge: null },
    { name: "Slim Fit Trousers", price: "$129", rating: 4, badge: null },
    { name: "Silk Scarf", price: "$65", rating: 5, badge: "Sale" },
    { name: "Cotton Tote", price: "$45", rating: 4, badge: null },
    { name: "Merino Crew", price: "$110", rating: 5, badge: "Best Seller" },
  ];
  const productGradients = [
    "from-gray-100 to-slate-200",
    "from-stone-100 to-neutral-200",
    "from-emerald-50 to-teal-100",
    "from-rose-50 to-pink-100",
    "from-blue-50 to-indigo-100",
    "from-amber-50 to-orange-100",
    "from-violet-50 to-purple-100",
    "from-cyan-50 to-sky-100",
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
          </div>
          <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            Shop All →
          </a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white shadow-sm">
                <div className={`absolute inset-0 bg-gradient-to-br ${productGradients[i]} group-hover:scale-105 transition-transform duration-500`} />
                {product.badge && (
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium text-white"
                    style={{ background: product.badge === "Sale" ? "#ef4444" : accent }}
                  >
                    {product.badge}
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                  <span className="text-sm font-semibold text-gray-900">{product.price}</span>
                </div>
                <StarRating count={product.rating} />
                <button className="mt-2 w-full py-2 rounded-lg text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 transition-all duration-200">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandFeatures({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.brandFeatures as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ title: string; desc: string }> ?? [
    { title: "Free Shipping", desc: "On all orders over $100" },
    { title: "Easy Returns", desc: "30-day no-questions policy" },
    { title: "Secure Payment", desc: "256-bit SSL encryption" },
    { title: "24/7 Support", desc: "Live chat & email support" },
  ];
  const icons = [
    "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4",
    "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
  ];
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icons[i]} />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{f.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.testimonials as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Loved by our customers";
  const subtitle = section?.subtitle as string ?? "Hear from the Minimal community";
  const testimonials = section?.items as Array<{ name: string; role: string; text: string }> ?? [
    { name: "Sarah Chen", role: "Verified Buyer", text: "The quality exceeded my expectations. The wool coat is absolutely stunning — I've received countless compliments." },
    { name: "James Walker", role: "Verified Buyer", text: "Shopping here is always a pleasure. Fast shipping, beautiful packaging, and the pieces last for years." },
    { name: "Emma Richards", role: "Verified Buyer", text: "I've never found a brand that balances minimalism with quality so perfectly. My entire wardrobe is slowly becoming Minimal." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MinimalCommerce({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Shop", href: "#" },
            { label: "New In", href: "#" },
            { label: "Sale", href: "#" },
            { label: "About", href: "#" },
          ],
          search: true,
          cart: true,
        },
        newsletter: {
          title: "Join the Minimal Edit",
          subtitle: "Subscribe for 10% off your first order, plus early access to new collections.",
          placeholder: "Enter your email",
          disclaimer: "No spam, ever. Unsubscribe anytime.",
        },
        footer: {
          description: "Thoughtfully designed essentials for a simpler wardrobe. Quality over quantity, always.",
          groups: [
            { title: "Shop", links: ["All Products", "Women", "Men", "Accessories", "Sale"] },
            { title: "Help", links: ["Shipping Info", "Returns", "Size Guide", "FAQ", "Track Order"] },
            { title: "Company", links: ["About Us", "Sustainability", "Careers", "Press", "Contact"] },
          ],
          socials: ["Instagram", "Twitter", "Pinterest", "TikTok"],
          copyright: "© 2026 Minimal. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Categories category={category.slug} variantId={variant.id} />
      <Products category={category.slug} variantId={variant.id} />
      <BrandFeatures category={category.slug} variantId={variant.id} />
      <Testimonials category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("ecommerce", "minimal", MinimalCommerce);
