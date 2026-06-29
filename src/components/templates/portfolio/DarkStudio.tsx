import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getContent } from "~/data/content";

const slides = [
  { title: "Ethereal", subtitle: "Brand Identity", gradient: "from-zinc-700 to-slate-900" },
  { title: "Onyx", subtitle: "Product Design", gradient: "from-zinc-800 to-slate-800" },
  { title: "Noir", subtitle: "Visual Campaign", gradient: "from-stone-700 to-zinc-900" },
  { title: "Phantom", subtitle: "Digital Experience", gradient: "from-slate-700 to-zinc-800" },
  { title: "Shadow", subtitle: "Motion Series", gradient: "from-zinc-700 to-stone-900" },
];

const works = [
  { name: "Ethereal Identity", category: "Branding", year: "2026" },
  { name: "Onyx Collection", category: "Product", year: "2026" },
  { name: "Noir Campaign", category: "Visual", year: "2025" },
  { name: "Phantom UI", category: "Digital", year: "2025" },
  { name: "Shadow Film", category: "Motion", year: "2025" },
  { name: "Obsidian Space", category: "Installation", year: "2024" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const [current, setCurrent] = useState(0);
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Creative Studio — Est. 2024";
  const headline = hero?.headline as string ?? "Dark Matter";
  const description = hero?.description as string ?? "We craft cinematic visual identities for brands that dare to stand in the shadows.";
  const primaryCta = hero?.primaryCta as string ?? "View Portfolio";
  const secondaryCta = hero?.secondaryCta as string ?? "Inquire";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 via-[#0a0a0f] to-slate-900" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-white/[0.02] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-zinc-500 mb-6">
              <span className="w-2 h-2 rounded-full bg-zinc-500" />
              {badge}
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight leading-[0.85] uppercase">
              {firstPart}
              <br />
              <span className="text-zinc-500">{lastWord}</span>
            </h1>
            <p className="text-base text-zinc-500 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all uppercase tracking-wider">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/50 border border-white/10 hover:border-white/20 transition-all uppercase tracking-wider">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-zinc-800 to-slate-900 rotate-12 border border-white/[0.04]" />
              <div className="absolute inset-4 rounded-[1.8rem] bg-gradient-to-br from-zinc-700 to-slate-800 -rotate-6 border border-white/[0.04]" />
              <div className="absolute inset-8 rounded-[1.5rem] overflow-hidden border border-white/[0.04]">
                <AnimatePresence mode="wait">
                  {(() => { const s = slides[current]!; return (
                  <motion.div key={current} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.8 }}
                    className={`absolute inset-0 bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                    <div className="text-center">
                      <div className="text-4xl font-black text-white/20">{s.title}</div>
                      <p className="text-zinc-400 text-xs mt-4 tracking-[0.3em] uppercase">{s.subtitle}</p>
                    </div>
                  </motion.div>
                  )})()}
                </AnimatePresence>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white w-6" : "bg-white/20"}`} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedWork({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.featuredWork as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Selected Works";
  const subtitle = section?.subtitle as string ?? "Projects that pushed boundaries";
  const items = section?.items as Array<{ name: string; category: string; year: string }> ?? [
    { name: "Ethereal Identity", category: "Branding", year: "2026" },
    { name: "Onyx Collection", category: "Product", year: "2026" },
    { name: "Noir Campaign", category: "Visual", year: "2025" },
    { name: "Phantom UI", category: "Digital", year: "2025" },
    { name: "Shadow Film", category: "Motion", year: "2025" },
    { name: "Obsidian Space", category: "Installation", year: "2024" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((w, i) => (
            <motion.div key={w.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-zinc-800 to-slate-900 border border-white/[0.04] mb-3 relative overflow-hidden">
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur text-[11px] font-medium text-white/80">{w.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-white">{w.name}</h3>
              <p className="text-sm text-zinc-400">{w.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParallaxStrip({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.parallaxStrip as Record<string, unknown> | undefined;
  const badge = section?.heading as string ?? "Our Philosophy";
  const quote = section?.quote as string ?? "In a world full of light, it's the shadows that define us.";
  const quoteParts = quote.split(", ");
  const firstPart = quoteParts[0] ?? quote;
  const secondPart = quoteParts[1] ?? "";
  return (
    <section className="py-32 bg-[#0a0a0f] relative overflow-hidden border-y border-white/[0.04]">
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-800/10 via-transparent to-zinc-800/5" />
      <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
        className="max-w-7xl mx-auto px-6 text-center relative">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-4 block">{badge}</span>
        <blockquote className="text-3xl md:text-5xl font-bold text-white leading-[1.15] max-w-4xl mx-auto">
          &ldquo;{firstPart},
          <br />
          <span className="text-zinc-500">{secondPart}&rdquo;</span>
        </blockquote>
      </motion.div>
    </section>
  );
}

function Services({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.services as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What We Do";
  const subtitle = section?.subtitle as string ?? "Full-service creative studio";
  const items = section?.items as Array<{ title: string; desc: string }> ?? [
    { title: "Brand Identity", desc: "Visual identities that leave a lasting impression. From logos to full brand systems." },
    { title: "Digital Design", desc: "Websites, apps, and interactive experiences crafted with precision and soul." },
    { title: "Motion & Film", desc: "Cinematic storytelling through animation, video, and visual effects." },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }} className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                <div className="w-4 h-4 rounded bg-zinc-400/40" />
              </div>
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DarkStudio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Work", href: "#" },
            { label: "Services", href: "#" },
            { label: "Process", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "The Darkroom",
          subtitle: "Monthly insights on design, process, and creative culture.",
        },
        footer: {
          description: "Cinematic creative studio based in New York. We craft visual identities for the bold.",
          groups: [
            { title: "Work", links: ["All Projects", "Brand Identity", "Digital", "Motion"] },
            { title: "Studio", links: ["About", "Process", "Services", "Careers"] },
            { title: "Connect", links: ["Instagram", "Vimeo", "Behance", "Contact"] },
          ],
          socials: [],
          copyright: "© 2026 STUDIO. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <FeaturedWork category={category.slug} variantId={variant.id} />
      <ParallaxStrip category={category.slug} variantId={variant.id} />
      <Services category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("portfolio", "dark", DarkStudio);
