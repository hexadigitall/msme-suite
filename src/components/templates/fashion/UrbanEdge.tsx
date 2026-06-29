import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Drop 004 — Limited Release";
  const description = hero?.description as string ?? "Where the street meets the runway. Utility-driven design for the unfiltered few.";
  const primaryCta = hero?.primaryCta as string ?? "Shop Drop";
  const secondaryCta = hero?.secondaryCta as string ?? "Lookbook";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 via-[#0a0a0f] to-gray-900" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-white/[0.02] blur-[80px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-zinc-500 mb-6">
              <span className="w-2 h-2 rounded-full bg-zinc-500" />
              {badge}
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-white tracking-tight leading-[0.85] uppercase">
              Concrete
              <br />
              <span className="text-zinc-500">Jungle</span>
            </h1>
            <p className="text-base text-zinc-500 max-w-sm mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all uppercase tracking-wider">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/50 border border-white/10 hover:border-white/20 hover:text-white/70 transition-all uppercase tracking-wider">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-zinc-800 to-zinc-900 rotate-12 border border-white/[0.04]" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-zinc-700 to-zinc-800 -rotate-6 border border-white/[0.04]" />
              <div className="absolute inset-12 rounded-[1.5rem] bg-gradient-to-br from-zinc-600 to-zinc-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl font-black text-white/10">URBAN</div>
                  <p className="text-zinc-400 text-xs mt-4 tracking-[0.3em] uppercase">Est. 2024</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white flex items-center justify-center">
                <span className="text-xs font-black text-black">004</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Drops({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.drops as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Drop 004";
  const subtitle = section?.subtitle as string ?? "Limited pieces — no restocks";
  const drops = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Oversized Parka", price: "$320" },
    { name: "Cargo Pant", price: "$195" },
    { name: "Graphic Tee", price: "$65" },
    { name: "Utility Vest", price: "$145" },
    { name: "Tactical Sneaker", price: "$220" },
    { name: "Mesh Jersey", price: "$95" },
  ];
  const gradients = ["from-zinc-700 to-zinc-800", "from-stone-700 to-zinc-800", "from-gray-700 to-zinc-800", "from-neutral-700 to-zinc-800", "from-zinc-700 to-gray-800", "from-stone-700 to-zinc-800"];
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
          {drops.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${gradients[i]} border border-white/[0.04] mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur text-[11px] font-medium text-white/80">Limited</span>
                <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              <h3 className="text-sm font-semibold text-white">{d.name}</h3>
              <p className="text-sm text-zinc-400">{d.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LookbookStrip() {
  return (
    <section className="py-16 bg-[#0a0a0f] border-y border-white/[0.04] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex gap-4 overflow-x-auto pb-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={`flex-shrink-0 w-48 aspect-[3/4] rounded-2xl bg-gradient-to-br ${i % 2 === 0 ? "from-zinc-700 to-zinc-800" : "from-stone-700 to-zinc-800"} border border-white/[0.04]`} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Values({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.values as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ label: string; desc: string }> ?? [
    { label: "Utility First", desc: "Every piece serves a purpose" },
    { label: "Limited Drops", desc: "Once it's gone, it's gone" },
    { label: "Built Tough", desc: "Ripstop, reinforced, field-tested" },
    { label: "Free Shipping", desc: "On all orders over $150" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((v, i) => (
            <motion.div key={v.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="text-center">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">{v.label}</h3>
              <p className="text-xs text-zinc-500 mt-1">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function UrbanEdge({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Drop", href: "#" },
            { label: "Archive", href: "#" },
            { label: "Collab", href: "#" },
            { label: "Journal", href: "#" },
          ],
          cart: true,
        },
        newsletter: {
          title: "Stay on the List",
          subtitle: "Early access to drops, collabs, and exclusive releases.",
        },
        footer: {
          description: "Street culture since 2024. Utility-driven design for the unfiltered.",
          groups: [
            { title: "Drops", links: ["Current Drop", "Archive", "Collaborations", "Size Guide"] },
            { title: "Support", links: ["Shipping", "Returns", "FAQ", "Contact"] },
            { title: "Connect", links: ["Instagram", "Twitter", "TikTok", "Discord"] },
          ],
          socials: [],
          copyright: "© 2026 URBAN. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Drops category={category.slug} variantId={variant.id} />
      <LookbookStrip />
      <Values category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("fashion", "urban", UrbanEdge);
