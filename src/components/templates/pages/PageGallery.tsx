import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

const ease = [0.25, 0.1, 0.25, 1] as const;

const galleryItems = [
  { title: "Spring Collection", category: "Featured", cols: "col-span-2 row-span-2" },
  { title: "Studio Session", category: "Behind the Scenes", cols: "col-span-1 row-span-1" },
  { title: "Product Launch", category: "Events", cols: "col-span-1 row-span-1" },
  { title: "Team Retreat", category: "Culture", cols: "col-span-1 row-span-1" },
  { title: "Customer Spotlight", category: "Community", cols: "col-span-1 row-span-1" },
  { title: "Workshop", category: "Education", cols: "col-span-2 row-span-1" },
  { title: "Night Event", category: "Events", cols: "col-span-1 row-span-2" },
  { title: "New Space", category: "Featured", cols: "col-span-1 row-span-1" },
];

const categories = ["All", "Featured", "Events", "Behind the Scenes", "Community", "Culture", "Education"];

const bgColors = [
  "bg-rose-100", "bg-sky-100", "bg-amber-100", "bg-emerald-100",
  "bg-violet-100", "bg-pink-100", "bg-cyan-100", "bg-lime-100",
];

export default function PageGallery({ category: cat, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  const c = variant.color;
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? galleryItems : galleryItems.filter((g) => g.category === activeFilter);

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}11, white, ${c}08)` }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: c }}>Our Work</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mt-4 mb-6">Gallery</h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              A visual journey through our projects, events, and everyday moments that define what we do.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeFilter === cat ? "text-white shadow-sm" : "text-gray-500 bg-gray-100 hover:bg-gray-200"
                }`}
                style={activeFilter === cat ? { background: c } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]"
            >
              {filtered.map((item, i) => (
                <div
                  key={item.title}
                  className={`${item.cols} rounded-2xl ${bgColors[i % bgColors.length]} p-6 flex flex-col justify-end cursor-pointer hover:shadow-lg transition-all group relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{item.category}</span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-1">{item.title}</h3>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
