import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const projects = [
  { title: "Bubblegum", tag: "Branding", gradient: "from-pink-200 to-amber-100" },
  { title: "Sunblast", tag: "Illustration", gradient: "from-amber-200 to-yellow-100" },
  { title: "Zigzag", tag: "Animation", gradient: "from-rose-200 to-pink-100" },
  { title: "Popcorn", tag: "UI/UX", gradient: "from-orange-200 to-amber-100" },
  { title: "Sprinkle", tag: "Branding", gradient: "from-pink-100 to-rose-100" },
  { title: "Cosmic", tag: "Illustration", gradient: "from-violet-200 to-pink-100" },
];

const shapes = [
  { emoji: "●", color: "text-pink-300", size: "text-5xl", top: "10%", left: "5%" },
  { emoji: "▲", color: "text-amber-300", size: "text-4xl", top: "15%", right: "10%" },
  { emoji: "■", color: "text-rose-200", size: "text-6xl", bottom: "20%", left: "8%" },
  { emoji: "✦", color: "text-pink-200", size: "text-3xl", top: "50%", right: "5%" },
  { emoji: "⬠", color: "text-amber-200", size: "text-5xl", bottom: "10%", right: "15%" },
  { emoji: "⬢", color: "text-rose-300", size: "text-4xl", top: "30%", left: "50%" },
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Creative Studio";
  const headline = hero?.headline as string ?? "Color outside the lines";
  const description = hero?.description as string ?? "We bring joy to design through bold colors, playful shapes, and unexpected delight.";
  const primaryCta = hero?.primaryCta as string ?? "See Our Work";
  const secondaryCta = hero?.secondaryCta as string ?? "Say Hello";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  useEffect(() => {
    const onMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-amber-50" />
      <motion.div animate={{ x: (mouse.x - window.innerWidth / 2) * 0.02, y: (mouse.y - window.innerHeight / 2) * 0.02 }} className="absolute inset-0 pointer-events-none">
        {shapes.map((s, i) => (
          <motion.span key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 0.6, scale: 1 }} transition={{ duration: 0.8, delay: i * 0.1 }}
            className={`absolute ${s.color} ${s.size} font-bold`}
            style={{ top: s.top, left: (s as any).left, right: (s as any).right, bottom: (s as any).bottom }}>
            {s.emoji}
          </motion.span>
        ))}
      </motion.div>
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-pink-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-pink-400" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-amber-400">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-400 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-pink-400 to-amber-400 hover:from-pink-500 hover:to-amber-500 transition-all shadow-lg shadow-pink-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-500 border border-gray-200 hover:border-gray-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-pink-100 via-amber-50 to-rose-100 rotate-12" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-pink-200 via-amber-100 to-rose-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🎨</div>
                  <p className="text-pink-500 font-medium">Make it Fun</p>
                  <p className="text-amber-400 text-xs mt-1">every day</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ColorfulGrid({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.projectGrid as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Things We've Made";
  const items = section?.items as Array<{ title: string; tag: string }> ?? [
    { title: "Bubblegum", tag: "Branding" },
    { title: "Sunblast", tag: "Illustration" },
    { title: "Zigzag", tag: "Animation" },
    { title: "Popcorn", tag: "UI/UX" },
    { title: "Sprinkle", tag: "Branding" },
    { title: "Cosmic", tag: "Illustration" },
  ];
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-400 mb-2 block">Projects</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-pink-500 hover:text-pink-600 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -6 }} className="group cursor-pointer">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${(projects[i] ?? projects[0]!).gradient} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/60 backdrop-blur text-[11px] font-medium text-gray-600">{p.tag}</span>
                <motion.div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-3xl">✨</span>
                </motion.div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.skills as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Skills & Superpowers";
  const skillItems = section?.items as Array<{ label: string; level: number }> ?? [
    { label: "Brand Design", level: 92 },
    { label: "Illustration", level: 88 },
    { label: "Animation", level: 78 },
    { label: "UI/UX", level: 85 },
  ];
  const emojis = ["🎯", "✏️", "🎬", "💻"];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-2 block">What We&apos;re Good At</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillItems.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{emojis[i] ?? "🎯"}</span>
                  <h3 className="font-semibold text-gray-900">{s.label}</h3>
                </div>
                <span className="text-sm font-bold text-pink-400">{s.level}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-amber-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FunFacts({ category, variantId }: { category: string; variantId: string }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const content = getContent(category, variantId);
  const section = content?.funFacts as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Fun Facts";
  const subtitle = section?.subtitle as string ?? "The quirky side of our studio";
  const factItems = section?.items as Array<{ fact: string; stat: string }> ?? [
    { fact: "We drink 8 cups of coffee per day", stat: "2,920/yr" },
    { fact: "Our playlists have 400+ followers", stat: "400+" },
    { fact: "Clients in 12 countries worldwide", stat: "12" },
    { fact: "We celebrate every project launch with cake", stat: "🎉" },
  ];
  const emojis = ["☕", "🎵", "🌍", "🎂"];
  return (
    <section className="py-24 bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {factItems.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
              onClick={() => setFlipped(flipped === i ? null : i)}
              className="p-8 rounded-2xl bg-white border border-gray-100 cursor-pointer text-center shadow-sm">
              <AnimatePresence mode="wait">
                {flipped === i ? (
                  <motion.div key="back" initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -90 }} transition={{ duration: 0.3 }}>
                    <div className="text-2xl font-bold text-pink-400 mb-2">{f.stat}</div>
                    <p className="text-sm text-gray-500">{f.fact}</p>
                  </motion.div>
                ) : (
                  <motion.div key="front" initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -90 }} transition={{ duration: 0.3 }}>
                    <div className="text-5xl mb-3">{emojis[i] ?? "☕"}</div>
                    <p className="text-sm text-gray-400">Tap to reveal</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PlayfulStudio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Work", href: "#" },
            { label: "Play", href: "#" },
            { label: "About", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "The Fun Club",
          subtitle: "Get monthly creative inspo, free resources, and studio updates.",
        },
        footer: {
          description: "A creative studio that believes design should be fun, bold, and full of personality.",
          groups: [
            { title: "Explore", links: ["Work", "Projects", "Blog", "Shop"] },
            { title: "Studio", links: ["About", "Process", "Services", "Careers"] },
            { title: "Connect", links: ["Instagram", "TikTok", "Dribbble", "Contact"] },
          ],
          socials: ["Instagram", "TikTok", "Dribbble"],
          copyright: "© 2026 PLAYFUL. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ColorfulGrid category={category.slug} variantId={variant.id} />
      <Skills category={category.slug} variantId={variant.id} />
      <FunFacts category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("portfolio", "playful", PlayfulStudio);
