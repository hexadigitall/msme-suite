import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const projects = [
  { title: "Horizon", category: "Branding", year: "2026", cols: "col-span-2", rows: "row-span-2" },
  { title: "Drift", category: "UI/UX", year: "2026", cols: "col-span-1", rows: "row-span-1" },
  { title: "Pulse", category: "Dev", year: "2025", cols: "col-span-1", rows: "row-span-1" },
  { title: "Mosaic", category: "Branding", year: "2025", cols: "col-span-1", rows: "row-span-2" },
  { title: "Echo", category: "UI/UX", year: "2025", cols: "col-span-1", rows: "row-span-1" },
  { title: "Vertex", category: "Dev", year: "2024", cols: "col-span-2", rows: "row-span-1" },
  { title: "Flux", category: "Branding", year: "2024", cols: "col-span-1", rows: "row-span-1" },
  { title: "Nova", category: "UI/UX", year: "2024", cols: "col-span-1", rows: "row-span-1" },
];

const categories = ["All", "Branding", "UI/UX", "Dev"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Product Designer";
  const headline = hero?.headline as string ?? "Design that speaks volumes";
  const description = hero?.description as string ?? "I craft digital experiences that blend aesthetics with purpose. Every pixel has a reason to exist.";
  const primaryCta = hero?.primaryCta as string ?? "View Projects";
  const secondaryCta = hero?.secondaryCta as string ?? "Get in Touch";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-blue-50" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-sky-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-sky-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-400 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-sky-500 hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-500 border border-gray-200 hover:border-gray-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 rotate-12" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl font-black text-sky-300/60">M</div>
                  <p className="text-sky-600 text-xs mt-4 tracking-[0.3em] uppercase">Est. 2024</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FilterBar() {
  const [active, setActive] = useState("All");
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
          {categories.map((c) => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${active === c ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
              {c}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectGrid() {
  const [lightbox, setLightbox] = useState<{ title: string; category: string; year: string } | null>(null);
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }}
              className={`${p.cols} ${p.rows} cursor-pointer group relative rounded-2xl overflow-hidden bg-gradient-to-br from-sky-100 via-white to-blue-50 border border-gray-100`}
              onClick={() => setLightbox(p)}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900">{p.title}</h3>
                  <p className="text-sm text-gray-400 mt-1">{p.category} · {p.year}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur text-sm font-medium text-gray-900 shadow-lg">View Project</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-2xl w-full bg-white rounded-3xl p-10 relative">
              <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-sky-100 via-white to-blue-50 mb-6 flex items-center justify-center">
                <span className="text-4xl font-black text-sky-300/60">{lightbox.title}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{lightbox.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{lightbox.category} · {lightbox.year}</p>
              <p className="text-gray-500 mt-4 leading-relaxed">A deep dive into the design process, challenges, and solutions that shaped this project.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function About({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.about as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Every line of code, every pixel placed with purpose";
  const description = section?.description as string ?? "With over a decade of experience in product design and development, I help brands turn complex ideas into intuitive, beautiful digital products.";
  const stats = section?.stats as Array<{ num: string; label: string }> ?? [
    { num: "10+", label: "Years Experience" },
    { num: "120+", label: "Projects Delivered" },
    { num: "48+", label: "Happy Clients" },
    { num: "12", label: "Awards Won" },
  ];
  const titleParts = heading.split(", ");
  const firstPart = titleParts[0] ?? heading;
  const secondPart = titleParts[1] ?? "";
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-400 mb-4 block">About</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] mb-6">
            {firstPart}
            {secondPart && <><br /><span className="text-sky-500">{secondPart}</span></>}
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <div className="text-3xl font-bold text-sky-500">{s.num}</div>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MinimalPortfolio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Work", href: "#" },
            { label: "About", href: "#" },
            { label: "Services", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get monthly insights on design, development, and creative process.",
        },
        footer: {
          description: "Design studio crafting purposeful digital experiences.",
          groups: [
            { title: "Projects", links: ["Branding", "UI/UX", "Development", "Archive"] },
            { title: "Studio", links: ["About", "Process", "Services", "Careers"] },
            { title: "Connect", links: ["Contact", "Dribbble", "GitHub", "LinkedIn"] },
          ],
          socials: ["Twitter", "Dribbble", "GitHub"],
          copyright: "© 2026 MINIMAL. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <FilterBar />
      <ProjectGrid />
      <About category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("portfolio", "minimal", MinimalPortfolio);
