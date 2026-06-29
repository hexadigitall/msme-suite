import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import BoldArchetype from "~/components/templates/archetypes/Bold";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Bold Brows";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Luscious Lashes";
  const description = hero?.description as string ?? "Expert brow shaping and lash extensions for a look that speaks volumes. Precision, style, care.";
  const primaryCta = hero?.primaryCta as string ?? "Book Now";
  const secondaryCta = hero?.secondaryCta as string ?? "View Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-amber-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-lg shadow-amber-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-600 border border-amber-200 hover:border-amber-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-100 via-orange-50 to-amber-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-amber-200 via-orange-100 to-amber-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">\uD83D\uDC41\uFE0F</div>
                  <p className="text-amber-700 font-medium">Brow & Lash Studio</p>
                  <p className="text-amber-500 text-xs mt-1">shape \u00b7 extend \u00b7 define</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-amber-100 to-orange-50", "from-orange-100 to-amber-50", "from-amber-50 to-orange-100", "from-orange-50 to-amber-100", "from-amber-200 to-orange-50", "from-orange-200 to-amber-50"];

function ServiceMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Brow & Lash Services";
  const description = section?.description as string ?? "Precision treatments for your most expressive feature";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Brow Shaping", price: "$25", desc: "Waxing, threading, or tweezing for perfect arches." },
    { name: "Brow Lamination", price: "$55", desc: "Tame and set brows in place for a fluffy look." },
    { name: "Microblading", price: "$300", desc: "Semi-permanent hair strokes for natural fullness." },
    { name: "Classic Lashes", price: "$80", desc: "Individual lashes for natural length and volume." },
    { name: "Volume Lashes", price: "$120", desc: "Russian volume technique for dramatic fullness." },
    { name: "Lash Lift & Tint", price: "$65", desc: "Lift, curl, and tint your natural lashes." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Services</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} p-6 border border-gray-100 cursor-pointer`}>
              <div className={`aspect-[3/2] rounded-xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl">{["\u2702\uFE0F", "\uD83E\uDDE5", "\u2712\uFE0F", "\uD83D\uDC41\uFE0F", "\uD83D\uDCAB", "\uD83D\uDD04"][i]!}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <span className="text-xs font-medium text-amber-500">{s.price}</span>
              </div>
              <p className="text-xs text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portfolioGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Work";
  const description = section?.description as string ?? "Before and after \u2014 see the difference";
  const items = section?.items as Array<{ name: string }> ?? [
    { name: "Natural Brows" },
    { name: "Fluffy Lamination" },
    { name: "Classic Lashes" },
    { name: "Volume Lashes" },
    { name: "Lash Lift" },
    { name: "Microblading" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Gallery</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((g, i) => (
            <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-2 relative overflow-hidden flex items-center justify-center`}>
                <span className="text-4xl">{["\uD83C\uDF3F", "\uD83E\uDDE5", "\uD83D\uDC41\uFE0F", "\uD83D\uDCAB", "\uD83D\uDD04", "\u2712\uFE0F"][i]!}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{g.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingTable({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricingTable as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Transparent Pricing";
  const description = section?.description as string ?? "No surprises, just beautiful results";
  const items = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Brow Wax", price: "$18" },
    { name: "Brow Threading", price: "$15" },
    { name: "Brow Tint", price: "$20" },
    { name: "Brow Lamination", price: "$55" },
    { name: "Classic Lashes Full Set", price: "$80" },
    { name: "Classic Lashes Fill", price: "$45" },
    { name: "Volume Lashes Full Set", price: "$120" },
    { name: "Volume Lashes Fill", price: "$65" },
    { name: "Lash Lift & Tint", price: "$65" },
    { name: "Microblading Initial", price: "$300" },
    { name: "Microblading Touch-Up", price: "$150" },
    { name: "Brow & Lash Combo", price: "$100" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Pricing</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04, ease }} whileHover={{ x: 4 }} className="flex items-center justify-between py-3 px-4 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer">
              <span className="text-sm text-gray-700">{p.name}</span>
              <span className="text-sm font-semibold text-amber-500">{p.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.quickBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book in Under a Minute";
  const description = section?.description as string ?? "Select your service, pick a time, and we\u2019ll take care of the rest.";
  const cta = section?.cta as string ?? "Book Appointment";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2 block">Quick Book</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Service</label>
                <div className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-400 cursor-pointer">Select a service...</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Date & Time</label>
                <div className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-400 cursor-pointer">Pick date & time...</div>
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-lg shadow-amber-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-amber-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">\uD83D\uDCC5</div>
              <p className="text-amber-700 font-medium">Quick & Easy Booking</p>
              <p className="text-amber-500 text-xs mt-1">instant confirmation</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function BrowLashStudio({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Book", href: "#" },
          ],
        },
        newsletter: {
          title: "Eye Love Beauty Tips",
          subtitle: "Brow and lash trends, care tips, and exclusive offers.",
          placeholder: "Your email",
        },
        footer: {
          description: "Expert brow and lash artistry.",
          groups: [
            { title: "Services", links: ["Brows", "Lashes", "Microblading", "Combos"] },
            { title: "Gallery", links: ["Before & After", "Inspiration", "Trends", "Tutorials"] },
            { title: "Info", links: ["About", "Aftercare", "FAQ", "Contact"] },
          ],
          socials: ["Instagram", "TikTok", "Pinterest"],
          copyright: "\u00a9 2026 BrowLash Studio. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <PortfolioGallery category={category.slug} variantId={variant.id} />
      <PricingTable category={category.slug} variantId={variant.id} />
      <QuickBooking category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("beauty", "brow-lash", BrowLashStudio);
