import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const tags = ["All", "Abstract", "Portrait", "Landscape", "Macro", "Urban"];

const galleryItems = [
  { id: 1, title: "Crimson Tide", tag: "Abstract", span: "row-span-2", gradient: "from-red-300 to-rose-400" },
  { id: 2, title: "Urban Solitude", tag: "Urban", span: "row-span-1", gradient: "from-gray-300 to-slate-400" },
  { id: 3, title: "Golden Hour", tag: "Landscape", span: "row-span-1", gradient: "from-amber-200 to-yellow-300" },
  { id: 4, title: "Deep Focus", tag: "Macro", span: "row-span-2", gradient: "from-emerald-300 to-teal-400" },
  { id: 5, title: "Silent Waters", tag: "Landscape", span: "row-span-1", gradient: "from-cyan-200 to-blue-300" },
  { id: 6, title: "Neon Nights", tag: "Urban", span: "row-span-1", gradient: "from-fuchsia-300 to-purple-400" },
  { id: 7, title: "Vivid Dreams", tag: "Abstract", span: "row-span-1", gradient: "from-pink-300 to-rose-300" },
  { id: 8, title: "Street Stories", tag: "Portrait", span: "row-span-2", gradient: "from-orange-200 to-amber-300" },
  { id: 9, title: "Frozen Motion", tag: "Macro", span: "row-span-1", gradient: "from-blue-200 to-indigo-300" },
  { id: 10, title: "Concrete Canvas", tag: "Urban", span: "row-span-1", gradient: "from-stone-300 to-zinc-400" },
  { id: 11, title: "Wild Bloom", tag: "Abstract", span: "row-span-2", gradient: "from-violet-300 to-purple-400" },
  { id: 12, title: "Quiet Morning", tag: "Landscape", span: "row-span-1", gradient: "from-sky-200 to-blue-200" },
  { id: 13, title: "Metal & Glass", tag: "Urban", span: "row-span-1", gradient: "from-zinc-300 to-stone-400" },
  { id: 14, title: "Liquid Light", tag: "Abstract", span: "row-span-1", gradient: "from-lime-200 to-emerald-300" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Visual Storyteller";
  const headline = hero?.headline as string ?? "Capturing the unseen beauty";
  const description = hero?.description as string ?? "A curated collection of moments frozen in time. Every frame tells a story waiting to be discovered.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Gallery";
  const secondaryCta = hero?.secondaryCta as string ?? "Get in Touch";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-purple-50" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-violet-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-violet-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-400 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-violet-500 hover:bg-violet-600 transition-all shadow-lg shadow-violet-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-500 border border-gray-200 hover:border-gray-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 rotate-12" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-violet-200 via-purple-100 to-fuchsia-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">📷</div>
                  <p className="text-violet-600 font-medium">Through My Lens</p>
                  <p className="text-violet-500 text-xs mt-1">est. 2024</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CategoryTags() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(8);
  const filtered = active === "All" ? galleryItems : galleryItems.filter((i) => i.tag === active);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3 mb-10 overflow-x-auto pb-2">
          {tags.map((t) => (
            <button key={t} onClick={() => { setActive(t); setVisible(8); }}
              className={`px-5 py-2 rounded-full text-sm transition-all whitespace-nowrap ${active === t ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
              {t}
            </button>
          ))}
        </motion.div>
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.slice(0, visible).map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }} whileHover={{ y: -4 }}
              className="group cursor-pointer relative overflow-hidden rounded-2xl break-inside-avoid border border-gray-100"
              style={{ minHeight: i % 3 === 0 ? "280px" : i % 3 === 1 ? "200px" : "240px" }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <span className="text-xs text-white/70">{item.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
        {visible < filtered.length && (
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-10">
            <button onClick={() => setVisible((v) => v + 8)} className="px-8 py-3 rounded-full text-sm font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 transition-all">
              Load More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function About({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.about as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Seeing the world one frame at a time";
  const description = section?.description as string ?? "Through my lens, I explore the intersection of light, shadow, and emotion. Every photograph is an invitation to see the extraordinary in the ordinary.";
  const stats = section?.stats as Array<{ num: string; label: string }> ?? [
    { num: "12K+", label: "Photos Taken" },
    { num: "200+", label: "Projects" },
    { num: "15+", label: "Countries" },
    { num: "8", label: "Awards" },
  ];
  const titleParts = heading.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-4 block">About the Artist</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] mb-6">
            {firstPart && <>{firstPart}<br /></>}
            <span className="text-violet-500">{lastWord}</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <div className="text-3xl font-bold text-violet-500">{s.num}</div>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MasonryGallery({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Gallery", href: "#" },
            { label: "Collections", href: "#" },
            { label: "About", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "The Lightbox Journal",
          subtitle: "Monthly photo stories, behind-the-scenes, and exclusive print releases.",
        },
        footer: {
          description: "Visual storytelling through the art of photography.",
          groups: [
            { title: "Gallery", links: ["Abstract", "Portrait", "Landscape", "Urban"] },
            { title: "Services", links: ["Prints", "Licensing", "Workshops", "Commission"] },
            { title: "Connect", links: ["Instagram", "500px", "Behance", "Contact"] },
          ],
          socials: ["Instagram", "Twitter", "Behance"],
          copyright: "© 2026 MASONRY. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CategoryTags />
      <About category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("portfolio", "masonry", MasonryGallery);
