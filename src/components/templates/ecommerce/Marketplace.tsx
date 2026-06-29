import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SidebarArchetype from "~/components/templates/archetypes/Sidebar";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "100k+ Products Available";
  const description = hero?.description as string ?? "Shop from thousands of independent sellers. Curated quality, trusted community, competitive prices.";
  const searchPlaceholder = hero?.searchPlaceholder as string ?? "Search products, stores, categories...";
  return (
    <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-600 text-xs font-medium mb-4">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-[1.1] mb-3">
            Discover <span className="text-sky-600">Everything</span> You Need
          </h1>
          <p className="text-base text-gray-500 mb-6 max-w-lg">
            {description}
          </p>
          <div className="relative max-w-md">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-shadow"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryPills({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.categoryPills as Record<string, unknown> | undefined;
  const categories = section?.items as string[] ?? ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Books"];
  return (
    <section className="py-6 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button key={c} className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium bg-gray-50 text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors border border-gray-100">
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productGrid as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Featured Products";
  const products = section?.items as Array<{ name: string; price: string; rating: number; reviewCount: number; store: string; badge: string | null }> ?? [
    { name: "Wireless Headphones", price: "$149", rating: 4.8, reviewCount: 234, store: "TechGrove", badge: "Best Seller" },
    { name: "Organic Cotton Tee", price: "$38", rating: 4.5, reviewCount: 189, store: "EcoThreads", badge: "Eco" },
    { name: "Ceramic Plant Pot", price: "$42", rating: 4.7, reviewCount: 97, store: "UrbanNest", badge: null },
    { name: "Vitamin C Serum", price: "$54", rating: 4.6, reviewCount: 412, store: "GlowLab", badge: "Trending" },
    { name: "Yoga Mat Premium", price: "$79", rating: 4.4, reviewCount: 156, store: "ZenFit", badge: null },
    { name: "Leather Journal", price: "$28", rating: 4.9, reviewCount: 73, store: "CraftedCo", badge: "Handmade" },
    { name: "Smart Water Bottle", price: "$45", rating: 4.3, reviewCount: 201, store: "HydraTech", badge: null },
    { name: "Wool Blanket", price: "$89", rating: 4.8, reviewCount: 64, store: "CozyHome", badge: "New" },
    { name: "Running Sneakers", price: "$129", rating: 4.6, reviewCount: 328, store: "StridePro", badge: null },
    { name: "Bamboo Cutting Board", price: "$34", rating: 4.7, reviewCount: 112, store: "KitchenCraft", badge: "Bestseller" },
    { name: "Scented Candle Set", price: "$48", rating: 4.5, reviewCount: 87, store: "Wick & Co", badge: null },
    { name: "Canvas Backpack", price: "$65", rating: 4.4, reviewCount: 145, store: "NomadGear", badge: "Sale" },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">{heading}</h2>
          <a href="#" className="text-sm font-medium text-sky-600 hover:text-sky-500 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href="#"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-sky-50 relative">
                {p.badge && (
                  <span className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold ${
                    p.badge === "Best Seller" || p.badge === "Bestseller" ? "bg-amber-100 text-amber-700" :
                    p.badge === "Trending" ? "bg-rose-100 text-rose-600" :
                    p.badge === "Eco" ? "bg-green-100 text-green-700" :
                    p.badge === "New" ? "bg-sky-100 text-sky-600" :
                    p.badge === "Handmade" ? "bg-purple-100 text-purple-600" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {p.badge}
                  </span>
                )}
                <button className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                  <svg className="w-3.5 h-3.5 text-gray-400 hover:text-rose-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-400 mb-0.5">{p.store}</p>
                <h3 className="text-sm font-medium text-gray-900 mb-1">{p.name}</h3>
                <div className="flex items-center gap-1 mb-1">
                  <div className="flex">
                    {[...Array(5)].map((_, s) => (
                      <svg key={s} className={`w-3 h-3 ${s < Math.floor(p.rating) ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">({p.reviewCount})</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">{p.price}</p>
              </div>
            </motion.a>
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
    { label: "Buyer Protection", desc: "Shop with confidence on every purchase" },
    { label: "Free Returns", desc: "30-day returns on eligible items" },
    { label: "Secure Payments", desc: "Multiple trusted payment options" },
    { label: "24/7 Support", desc: "Dedicated help center always available" },
  ];
  return (
    <section className="py-16 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900">{item.label}</h3>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Marketplace({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SidebarArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Shop All", href: "#" },
            { label: "Categories", href: "#" },
            { label: "Deals", href: "#" },
            { label: "Sell", href: "#" },
          ],
          search: true,
          cart: true,
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get exclusive deals, new arrivals, and seller stories delivered to your inbox.",
        },
        footer: {
          description: "The marketplace built for independent sellers and conscious buyers.",
          groups: [
            { title: "Browse", links: ["All Products", "Categories", "Deals", "New Arrivals"] },
            { title: "Sell", links: ["Start Selling", "Seller Guide", "Pricing", "Success Stories"] },
            { title: "Support", links: ["Help Center", "Returns", "Contact", "Community"] },
          ],
          socials: ["Instagram", "Pinterest", "Twitter"],
          copyright: "© 2026 Marketplace. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CategoryPills category={category.slug} variantId={variant.id} />
      <ProductGrid category={category.slug} variantId={variant.id} />
      <Features category={category.slug} variantId={variant.id} />
    </SidebarArchetype>
  );
}

registerTemplate("ecommerce", "marketplace", Marketplace);
