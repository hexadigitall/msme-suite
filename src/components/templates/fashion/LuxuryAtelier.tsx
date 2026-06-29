import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const cities = hero?.cities as string ?? "Paris · Milan · London";
  const since = hero?.since as string ?? "Since 1924";
  const description = hero?.description as string ?? "A century of craftsmanship. Each garment, a masterpiece of tailoring and textile innovation, hand-finished in our ateliers.";
  const primaryCta = hero?.primaryCta as string ?? "Discover the Maison";
  const secondaryCta = hero?.secondaryCta as string ?? "Book an Appointment";
  return (
    <section className="relative min-h-screen flex items-end bg-[#0a0a0f] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-[#0a0a0f] to-yellow-900/10" />
      <div className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-amber-500/[0.03] blur-[120px]" />
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
      <div className="relative max-w-7xl mx-auto px-8 w-full pb-24 pt-48">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-amber-200/40 mb-8">
              <span>{cities}</span>
              <span className="w-px h-3 bg-amber-200/20" />
              <span>{since}</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tight leading-[0.9]">
              <span className="text-white">L&apos;Art de</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-300">l&apos;Élégance</span>
            </h1>
            <p className="text-base text-amber-100/30 max-w-md mt-6 leading-relaxed font-light">
              {description}
            </p>
            <div className="flex items-center gap-8 mt-10">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-amber-200 border-b border-amber-200/30 pb-0.5 hover:border-amber-200 transition-all">
                {primaryCta}
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="text-sm text-amber-200/30 hover:text-amber-200/60 transition-colors">{secondaryCta}</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }} className="hidden lg:block">
            <div className="max-w-xs ml-auto">
              <div className="aspect-[3/4] rounded-sm bg-gradient-to-br from-amber-900/20 via-amber-800/10 to-yellow-900/20 border border-amber-900/30 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-amber-500/10 text-7xl font-serif italic">A</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0f] to-transparent">
                  <div className="border-l-2 border-amber-500/50 pl-4">
                    <p className="text-amber-200/60 text-xs font-light italic tracking-wide">&ldquo;Luxury is in each detail.&rdquo;</p>
                    <p className="text-amber-200/30 text-[10px] mt-2 uppercase tracking-[0.2em]">Hubert de Givenchy</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Collections({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.collections as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "The Art of Making";
  const cols = section?.items as Array<{ name: string; season: string; label: string }> ?? [
    { name: "Haute Couture", season: "SS 2026", label: "Bespoke" },
    { name: "Prêt-à-Porter", season: "FW 2025", label: "Ready-to-Wear" },
    { name: "Accessoires", season: "Permanent", label: "Collection" },
  ];
  const gradients = ["from-amber-900/30 to-yellow-900/20", "from-stone-900/30 to-zinc-900/20", "from-amber-800/20 to-stone-900/30"];
  return (
    <section className="py-32 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-amber-300/50 mb-4 block">Les Collections</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cols.map((c, i) => (
            <motion.a key={c.name} href="#" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }} whileHover={{ y: -6 }} className="group block">
              <div className={`aspect-[4/5] rounded-sm ${gradients[i]} border border-amber-900/20 relative overflow-hidden`}>
                <span className="absolute top-6 left-6 text-xs tracking-[0.2em] uppercase text-amber-300/60">{c.label}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-serif text-white mb-1">{c.name}</h3>
                  <p className="text-sm text-amber-200/40">{c.season}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SavoirFaire({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.savoirFaire as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "A Century of Craftsmanship";
  const description = section?.description as string ?? "In our Parisian atelier, master tailors and artisans continue a tradition of excellence passed down through four generations. Each garment requires a minimum of 60 hours of hand-finishing.";
  const primaryCta = section?.primaryCta as string ?? "Visit Our Atelier";
  const materials = section?.materials as string[] ?? ["Silk from Lyon", "Cashmere from Mongolia", "Linen from Ireland", "Wool from Scotland"];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-amber-900/10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <span className="text-xs tracking-[0.3em] uppercase text-amber-300/50 mb-4 block">Savoir-Faire</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-[1.15] mb-6">
              {heading.split(",")[0]},
              <br />
              <span className="text-amber-200/80">{heading.split(",")[1]?.trim() ?? "Craftsmanship"}</span>
            </h2>
            <p className="text-amber-100/30 leading-relaxed mb-8 font-light">
              {description}
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-amber-200 border-b border-amber-200/30 pb-0.5 hover:border-amber-200 transition-all">
              {primaryCta}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid grid-cols-2 gap-4">
            {materials.map((m, i) => (
              <div key={m} className="aspect-square rounded-sm bg-amber-900/10 border border-amber-900/20 flex items-center justify-center p-4">
                <div className="text-center">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 mx-auto mb-2" />
                  <p className="text-xs text-amber-200/40">{m}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.services as Record<string, unknown> | undefined;
  const items = section?.items as Array<{ title: string; desc: string }> ?? [
    { title: "Bespoke Tailoring", desc: "Personal fittings with our master tailor" },
    { title: "Private Viewings", desc: "Exclusive previews of new collections" },
    { title: "Heritage Repair", desc: "Restoration of vintage pieces" },
    { title: "Concierge", desc: "Dedicated client liaison 24/7" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <h3 className="text-sm font-serif text-amber-200 mb-1">{s.title}</h3>
              <p className="text-xs text-amber-100/30">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LuxuryAtelier({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Haute Couture", href: "#" },
            { label: "Prêt-à-Porter", href: "#" },
            { label: "Accessories", href: "#" },
            { label: "Maison", href: "#" },
          ],
          megaMenu: [
            { title: "Haute Couture", items: ["Spring/Summer 2026", "Fall/Winter 2025", "Bespoke Services"] },
            { title: "Prêt-à-Porter", items: ["New Arrivals", "Collections", "Runway Looks"] },
            { title: "Accessories", items: ["Bags", "Footwear", "Jewelry", "Silk Scarves"] },
            { title: "Maison", items: ["Heritage", "Savoir-Faire", "Boutiques", "Contact"] },
          ],
        },
        newsletter: {
          title: "Le Journal",
          subtitle: "Exclusive invitations, collection previews, and stories from the maison.",
        },
        footer: {
          description: "Craftsmanship since 1924.",
          groups: [
            { title: "Couture", links: ["Haute Couture", "Bespoke", "Bridal", "Eveningwear"] },
            { title: "Prêt-à-Porter", links: ["New Arrivals", "Collections", "Runway", "Lookbook"] },
            { title: "Maison", links: ["Heritage", "Atelier", "Boutiques", "Careers"] },
            { title: "Service", links: ["Client Services", "Repairs", "Appointments", "Contact"] },
          ],
          socials: [],
          copyright: "© 2026 Atelier. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Collections category={category.slug} variantId={variant.id} />
      <SavoirFaire category={category.slug} variantId={variant.id} />
      <Services category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("fashion", "luxury", LuxuryAtelier);
