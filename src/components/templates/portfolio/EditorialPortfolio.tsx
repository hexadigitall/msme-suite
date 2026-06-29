import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getContent } from "~/data/content";

const caseStudies = [
  {
    title: "Bloom Identity",
    client: "Bloom Cosmetics",
    tag: "Branding",
    year: "2026",
    gradient: "from-emerald-100 to-cyan-50",
    result: "240% engagement increase",
    quote: "They didn't just design our brand—they told our story.",
    author: "Sarah Chen, Founder",
  },
  {
    title: "Tide Platform",
    client: "Tide Finance",
    tag: "UI/UX",
    year: "2025",
    gradient: "from-cyan-100 to-emerald-50",
    result: "3.2x user retention",
    quote: "The research phase was the most thorough I've ever seen.",
    author: "Marcus Lee, CPO",
  },
  {
    title: "Verde Campaign",
    client: "Verde Foods",
    tag: "Campaign",
    year: "2025",
    gradient: "from-emerald-100 to-teal-50",
    result: "180% sales growth",
    quote: "A campaign that actually understood our mission.",
    author: "Ana Martinez, CMO",
  },
  {
    title: "Wavelength App",
    client: "Wavelength Inc.",
    tag: "Product",
    year: "2024",
    gradient: "from-cyan-100 to-sky-50",
    result: "4.8 app store rating",
    quote: "They turned our vision into something extraordinary.",
    author: "David Kim, CEO",
  },
];

const timeline = [
  { phase: "Discovery", desc: "Research, interviews, competitive audit", duration: "1-2 weeks" },
  { phase: "Strategy", desc: "Information architecture, user flows, wireframes", duration: "2-3 weeks" },
  { phase: "Design", desc: "Visual identity, UI design, prototypes", duration: "3-4 weeks" },
  { phase: "Deliver", desc: "Development handoff, QA, launch support", duration: "2-3 weeks" },
];

const categories = ["All", "Branding", "UI/UX", "Campaign", "Product"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Design & Strategy Studio";
  const headline = hero?.headline as string ?? "Stories that build brands";
  const description = hero?.description as string ?? "We partner with founders and teams to craft brands that connect. Every project is a story waiting to be told.";
  const primaryCta = hero?.primaryCta as string ?? "Read Case Studies";
  const secondaryCta = hero?.secondaryCta as string ?? "Start a Project";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-emerald-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-emerald-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-400 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-500 border border-gray-200 hover:border-gray-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-cyan-50 to-teal-100 rotate-12" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-cyan-100 to-teal-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">📖</div>
                  <p className="text-emerald-600 font-medium">Case by Case</p>
                  <p className="text-emerald-500 text-xs mt-1">est. 2024</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesSection({ category, variantId }: { category: string; variantId: string }) {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);
  const content = getContent(category, variantId);
  const section = content?.caseStudies as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Recent Work";
  const caseItems = section?.items as Array<{ title: string; client: string; tag: string; year: string; result: string; quote: string; author: string }> ?? caseStudies.map((c) => ({
    title: c.title, client: c.client, tag: c.tag, year: c.year, result: c.result, quote: c.quote, author: c.author,
  }));
  const filtered = active === "All" ? caseItems : caseItems.filter((c) => c.tag === active);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400 mb-2 block">Case Studies</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <div className="hidden md:flex items-center gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setActive(c)}
                className={`px-4 py-1.5 rounded-full text-sm transition-all ${active === c ? "bg-gray-900 text-white" : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-200"}`}>
                {c}
              </button>
            ))}
          </div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((cs, i) => {
            const visual = caseStudies.find((c) => c.title === cs.title) ?? caseStudies[i % caseStudies.length]!;
            const v = visual!;
            return (
            <motion.div key={cs.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group cursor-pointer" onClick={() => setExpanded(expanded === i ? null : i)}>
              <div className={`aspect-[16/9] rounded-2xl bg-gradient-to-br ${v.gradient} mb-4 relative overflow-hidden border border-gray-100`}>
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-700">{cs.tag}</span>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-sm font-bold text-emerald-600 bg-white/80 backdrop-blur px-3 py-1 rounded-full">{cs.result}</span>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{cs.title}</h3>
                  <p className="text-sm text-gray-400">{cs.client} · {cs.year}</p>
                </div>
                <span className="text-emerald-500 text-sm group-hover:translate-x-1 transition-transform">→</span>
              </div>
              <AnimatePresence>
                {expanded === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="mt-4 p-5 rounded-xl bg-white border border-gray-100">
                      <p className="text-sm text-gray-500 italic">&ldquo;{cs.quote}&rdquo;</p>
                      <p className="text-xs text-gray-400 mt-2">— {cs.author}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessTimeline({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.process as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "The Process";
  const subtitle = section?.subtitle as string ?? "From discovery to launch — a proven approach";
  const processItems = section?.items as Array<{ phase: string; desc: string; duration: string }> ?? [
    { phase: "Discovery", desc: "Research, interviews, competitive audit", duration: "1-2 weeks" },
    { phase: "Strategy", desc: "Information architecture, user flows, wireframes", duration: "2-3 weeks" },
    { phase: "Design", desc: "Visual identity, UI design, prototypes", duration: "3-4 weeks" },
    { phase: "Deliver", desc: "Development handoff, QA, launch support", duration: "2-3 weeks" },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400 mb-2 block">How We Work</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />
          <div className="space-y-12">
            {processItems.map((t, i) => (
              <motion.div key={t.phase} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }} className="relative pl-0 md:pl-16">
                <div className="hidden md:flex absolute left-3 w-6 h-6 rounded-full bg-emerald-500 border-4 border-white shadow -translate-x-1/2 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{t.phase}</h3>
                    <span className="text-xs text-emerald-500 font-medium">{t.duration}</span>
                  </div>
                  <p className="text-sm text-gray-500">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientQuotes({ category, variantId }: { category: string; variantId: string }) {
  const [index, setIndex] = useState(0);
  const content = getContent(category, variantId);
  const section = content?.clientQuotes as Record<string, unknown> | undefined;
  const badge = section?.heading as string ?? "Client Voices";
  const quotes = section?.items as Array<{ text: string; author: string; role: string }> ?? [
    { text: "They didn't just design our brand—they understood our soul. The process was transformative.", author: "Sarah Chen", role: "Founder, Bloom Cosmetics" },
    { text: "The most collaborative agency we've ever worked with. Every decision was backed by research.", author: "Marcus Lee", role: "CPO, Tide Finance" },
    { text: "Our sales doubled after the rebrand. But more importantly, our team feels proud of our brand again.", author: "Ana Martinez", role: "CMO, Verde Foods" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setIndex((c) => (c + 1) % quotes.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400 mb-4 block">{badge}</span>
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
              {(() => { const q = quotes[index]!; return (<>
              <blockquote className="text-2xl md:text-3xl font-medium text-gray-900 leading-[1.3] mb-8">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <div>
                <p className="font-semibold text-gray-900">{q.author}</p>
                <p className="text-sm text-gray-400">{q.role}</p>
              </div>
              </>)})()}
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-2 mt-8">
            {quotes.map((_, i) => (
              <button key={i} onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === index ? "bg-emerald-500 w-8" : "bg-gray-300"}`} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function EditorialPortfolio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Case Studies", href: "#" },
            { label: "Process", href: "#" },
            { label: "Journal", href: "#" },
            { label: "Contact", href: "#" },
          ],
        },
        newsletter: {
          title: "The Editorial",
          subtitle: "Monthly stories on brand strategy, design process, and founder insights.",
        },
        footer: {
          description: "A design and strategy studio helping founders build brands that connect.",
          groups: [
            { title: "Work", links: ["Case Studies", "Branding", "UI/UX", "Campaign"] },
            { title: "Learn", links: ["Process", "Journal", "Resources", "FAQ"] },
            { title: "Connect", links: ["Contact", "LinkedIn", "Twitter", "Dribbble"] },
          ],
          socials: ["LinkedIn", "Twitter", "Dribbble"],
          copyright: "© 2026 EDITORIAL. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CaseStudiesSection category={category.slug} variantId={variant.id} />
      <ProcessTimeline category={category.slug} variantId={variant.id} />
      <ClientQuotes category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("portfolio", "editorial", EditorialPortfolio);
