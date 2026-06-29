import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Drop 02.2026 — Now Live";
  const headline = hero?.headline as string ?? "Own the Spotlight";
  const description = hero?.description as string ?? "Bold fashion for those who refuse to blend in. Limited drops, premium fabrication, uncompromising attitude.";
  const primaryCta = hero?.primaryCta as string ?? "Shop the Drop";
  const secondaryCta = hero?.secondaryCta as string ?? "Lookbook";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-violet-500/10" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
              {badge}
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] mb-4">
              <span className="text-white">Own the</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-violet-400 to-indigo-400">Spotlight</span>
            </h1>
            <p className="text-lg text-white/40 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-fuchsia-500 to-violet-500 hover:from-fuchsia-400 hover:to-violet-400 transition-all shadow-lg shadow-fuchsia-500/25">
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/60 border border-white/10 hover:border-white/20 hover:text-white/80 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[3/4] max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 rotate-6" />
              <div className="absolute inset-4 rounded-[1.8rem] bg-gradient-to-br from-fuchsia-500/10 to-violet-500/5 -rotate-3" />
              <div className="absolute inset-8 rounded-[1.5rem] bg-gradient-to-br from-fuchsia-500/30 via-violet-500/20 to-indigo-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">✦</div>
                  <p className="text-white/60 text-sm font-medium tracking-widest uppercase">Bold Collection</p>
                  <p className="text-white/30 text-xs mt-1">Limited Edition</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BrandsBar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.brands as Record<string, unknown> | undefined;
  const brands = section?.items as string[] ?? ["Maison", "AVANT", "STUDIO", "KINETIC", "EDGE", "FORMA", "RADIANT", "VANGUARD"];
  return (
    <section className="py-8 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-8 md:gap-16 overflow-x-auto">
          {brands.map((b) => (
            <span key={b} className="text-sm font-semibold text-white/20 hover:text-white/40 transition-colors whitespace-nowrap tracking-widest uppercase">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.featuredDrop as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Featured Drop";
  const subtitle = section?.subtitle as string ?? "The most sought-after pieces this season";
  const products = section?.items as Array<{ name: string; price: string; badge: string | null }> ?? [
    { name: "Structured Blazer", price: "$420", badge: "New" },
    { name: "Asymmetric Dress", price: "$320", badge: null },
    { name: "Platform Boot", price: "$280", badge: "Best Seller" },
    { name: "Chain Detail Bag", price: "$380", badge: null },
    { name: "Oversized Coat", price: "$550", badge: "Exclusive" },
    { name: "Wide Leg Trouser", price: "$260", badge: null },
    { name: "Cropped Top", price: "$140", badge: "New" },
    { name: "Statement Jacket", price: "$490", badge: null },
  ];
  const productBgs = [
    "from-fuchsia-500/20 to-violet-500/10",
    "from-violet-500/20 to-indigo-500/10",
    "from-pink-500/20 to-fuchsia-500/10",
    "from-indigo-500/20 to-purple-500/10",
    "from-fuchsia-500/15 to-pink-500/10",
    "from-violet-500/15 to-indigo-500/10",
    "from-purple-500/20 to-fuchsia-500/10",
    "from-pink-500/15 to-violet-500/10",
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-white/30 mt-1 text-sm">{subtitle}</p>
          </div>
          <a href="#" className="text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group block"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3 border border-white/[0.06]">
                <div className={`absolute inset-0 bg-gradient-to-br ${productBgs[i]} group-hover:scale-105 transition-transform duration-700`} />
                {p.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium text-white bg-fuchsia-500/80 backdrop-blur">
                    {p.badge}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-white">{p.name}</h3>
                    <p className="text-sm text-white/50">{p.price}</p>
                  </div>
                  <button className="w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-colors">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.values as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ label: string; desc: string }> ?? [
    { label: "Limited Drops", desc: "Each piece produced in small batches" },
    { label: "Premium Materials", desc: "Japanese, Italian, and French textiles" },
    { label: "Carbon Neutral", desc: "Offsetting 100% of production emissions" },
    { label: "Free Express", desc: "Free worldwide shipping on orders $200+" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="text-center">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 flex items-center justify-center mx-auto mb-3">
                <div className="w-4 h-4 rounded bg-fuchsia-400/40" />
              </div>
              <h3 className="text-sm font-semibold text-white">{item.label}</h3>
              <p className="text-xs text-white/30 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BoldStorefront({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Shop", href: "#" },
            { label: "New", href: "#" },
            { label: "Brands", href: "#" },
            { label: "Sale", href: "#" },
          ],
          search: true,
          cart: true,
        },
        newsletter: {
          title: "Get Early Access",
          subtitle: "Be the first to know about drops, collaborations, and exclusive previews.",
        },
        footer: {
          description: "Defying conventions since 2024. Limited drops, unlimited attitude.",
          groups: [
            { title: "Shop", links: ["All Products", "New Drops", "Brands", "Archive"] },
            { title: "Support", links: ["Shipping", "Returns", "Size Guide", "Contact"] },
            { title: "Connect", links: ["Instagram", "Twitter", "TikTok", "Discord"] },
          ],
          socials: [],
          copyright: "© 2026 BOLD. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <BrandsBar category={category.slug} variantId={variant.id} />
      <Products category={category.slug} variantId={variant.id} />
      <Values category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("ecommerce", "bold", BoldStorefront);
