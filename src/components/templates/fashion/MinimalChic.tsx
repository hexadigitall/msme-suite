import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Spring 2026 Collection";
  const description = hero?.description as string ?? "Whisper-light fabrics in muted tones. Minimal silhouettes reimagined for the modern wardrobe.";
  const primaryCta = hero?.primaryCta as string ?? "Explore";
  const secondaryCta = hero?.secondaryCta as string ?? "Lookbook";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 tracking-tight leading-[0.95] mb-4">
              Soft.
              <br />
              <span className="text-rose-300 font-normal italic">Effortless.</span>
            </h1>
            <p className="text-base text-gray-400 max-w-sm leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-rose-300 hover:bg-rose-400 transition-all">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-rose-400 border border-rose-200 hover:border-rose-300 transition-all">{secondaryCta}</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[5/6] max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-rose-200 via-pink-100 to-rose-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/60 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-rose-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-rose-400 font-medium text-sm">Designed in Paris</p>
                  <p className="text-rose-300 text-xs mt-1">Hand-finished details</p>
                </div>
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
  const heading = section?.heading as string ?? "Categories";
  const subtitle = section?.subtitle as string ?? "Curated for every occasion";
  const items = section?.items as Array<{ name: string; count: string }> ?? [
    { name: "Dresses", count: "28 styles" },
    { name: "Tops", count: "34 styles" },
    { name: "Bottoms", count: "22 styles" },
    { name: "Outerwear", count: "16 styles" },
  ];
  const gradients = ["from-rose-100 to-pink-50", "from-pink-100 to-rose-50", "from-stone-100 to-neutral-50", "from-amber-50 to-rose-50"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-light text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-rose-400 hover:text-rose-500 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((c, i) => (
            <motion.a key={c.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -6 }} className="group block">
              <div className={`aspect-[3/4] rounded-3xl bg-gradient-to-br ${gradients[i]} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.02] to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg font-medium text-gray-900">{c.name}</h3>
                  <p className="text-sm text-gray-500">{c.count}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lookbook({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.lookbook as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "The Lookbook";
  const subtitle = section?.subtitle as string ?? "Soft silhouettes for spring";
  const looks = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Silk Blouse", price: "$240" },
    { name: "Linen Blend Dress", price: "$320" },
    { name: "Wide Leg Pant", price: "$210" },
    { name: "Cropped Jacket", price: "$390" },
    { name: "Cashmere Crew", price: "$280" },
    { name: "Pleated Skirt", price: "$195" },
  ];
  const gradients = ["from-rose-50 to-pink-50", "from-stone-50 to-neutral-50", "from-rose-50 to-stone-50", "from-pink-50 to-rose-50", "from-amber-50 to-rose-50", "from-stone-50 to-rose-50"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-light text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-rose-400 hover:text-rose-500 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {looks.map((l, i) => (
            <motion.div key={l.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${gradients[i]} mb-3 relative overflow-hidden`}>
                <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/60 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <h3 className="text-sm font-medium text-gray-900">{l.name}</h3>
              <p className="text-sm text-gray-500">{l.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStory({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.brandStory as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Clothes should be quiet so the person wearing them can be heard.";
  const description = section?.description as string ?? "Every piece is designed with intention — using natural fibers, gentle dyes, and timeless cuts that transcend seasons.";
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="text-xs tracking-[0.25em] uppercase text-rose-300 mb-4 block">Our Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 leading-[1.2] mb-6">
            Clothes should be
            <br />
            <span className="italic text-rose-300">quiet</span> so the person
            <br />
            wearing them can be heard.
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto leading-relaxed">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default function MinimalChic({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "New In", href: "#" },
            { label: "Collections", href: "#" },
            { label: "Essentials", href: "#" },
            { label: "About", href: "#" },
          ],
        },
        newsletter: {
          title: "Join the Inner Circle",
          subtitle: "Early access to collections, private sales, and curated style notes.",
        },
        footer: {
          description: "Minimal essentials, thoughtfully made.",
          groups: [
            { title: "Shop", links: ["New In", "Dresses", "Tops", "Sale"] },
            { title: "Help", links: ["Shipping", "Returns", "Size Guide", "Contact"] },
            { title: "Connect", links: ["Instagram", "Pinterest", "Newsletter", "Press"] },
          ],
          socials: ["Instagram", "Pinterest", "TikTok"],
          copyright: "© 2026 Chic. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Categories category={category.slug} variantId={variant.id} />
      <Lookbook category={category.slug} variantId={variant.id} />
      <BrandStory category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("fashion", "minimal-chic", MinimalChic);
