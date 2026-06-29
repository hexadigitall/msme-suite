import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Clear Skin";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Confident You";
  const description = hero?.description as string ?? "Clinical-grade skincare treatments tailored to your unique complexion. Science-backed results.";
  const primaryCta = hero?.primaryCta as string ?? "Book Consultation";
  const secondaryCta = hero?.secondaryCta as string ?? "Our Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-teal-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-teal-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-teal-400 to-cyan-500 hover:from-teal-300 hover:to-cyan-400 transition-all shadow-lg shadow-teal-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-teal-600 border border-teal-200 hover:border-teal-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-teal-100 via-cyan-50 to-teal-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-teal-200 via-cyan-100 to-teal-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">\u2728</div>
                  <p className="text-teal-700 font-medium">Clinical Skincare</p>
                  <p className="text-teal-500 text-xs mt-1">science \u00b7 care \u00b7 results</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-teal-100 to-cyan-50", "from-cyan-100 to-teal-50", "from-teal-50 to-cyan-100", "from-cyan-50 to-teal-100", "from-teal-200 to-cyan-50", "from-cyan-200 to-teal-50"];

function ServiceCards({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceCards as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Clinical-Grade Treatments";
  const description = section?.description as string ?? "Evidence-based solutions for every skin concern";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Clinical Facial", price: "$95", desc: "Deep cleansing, extractions, and custom serums." },
    { name: "Chemical Peel", price: "$120", desc: "Medical-grade peel for resurfacing and glow." },
    { name: "Microneedling", price: "$200", desc: "Collagen induction therapy for texture and scars." },
    { name: "Acne Treatment", price: "$85", desc: "Targeted treatment for active breakouts." },
    { name: "LED Therapy", price: "$75", desc: "Light therapy for inflammation and aging." },
    { name: "Dermaplaning", price: "$70", desc: "Gentle exfoliation to remove dead skin and peach fuzz." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Skincare Services</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} p-6 border border-gray-100 cursor-pointer`}>
              <div className={`aspect-[3/2] rounded-xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl">{["\uD83E\uDDD6\u200D\u2640\uFE0F", "\uD83E\uDD0D", "\uD83D\uDC89", "\uD83D\uDD2C", "\uD83D\uDCA1", "\uD83E\uDDB1"][i]!}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <span className="text-xs font-medium text-teal-500">{s.price}</span>
              </div>
              <p className="text-xs text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductLine({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productLine as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Professional Skincare Line";
  const items = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Gentle Cleanser", price: "$32" },
    { name: "Vitamin C Serum", price: "$58" },
    { name: "Hyaluronic Acid", price: "$48" },
    { name: "Retinol Treatment", price: "$65" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Products</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-teal-500 hover:text-teal-600 transition-colors">Shop All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-3 relative overflow-hidden flex items-center justify-center`}>
                <span className="text-4xl">\uD83E\uDDF4</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-teal-500">{p.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.consultationBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book a Skin Consultation";
  const description = section?.description as string ?? "Start with a comprehensive skin analysis. We\u2019ll create a personalized treatment plan just for you.";
  const steps = section?.steps as Array<{ icon: string; title: string; desc: string }> ?? [
    { icon: "\uD83D\uDD0D", title: "Skin Analysis", desc: "Detailed assessment of your skin type and concerns" },
    { icon: "\uD83D\uDCCB", title: "Custom Plan", desc: "Tailored treatment roadmap for your goals" },
    { icon: "\uD83D\uDCAC", title: "Follow-Up", desc: "Ongoing support and plan adjustments" },
  ];
  const cta = section?.cta as string ?? "Schedule Consultation";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Consultation</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="space-y-3 mb-6">
              {steps.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-teal-400 to-cyan-500 hover:from-teal-300 hover:to-cyan-400 transition-all shadow-lg shadow-teal-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-teal-100 via-cyan-50 to-teal-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">\uD83D\uDCCB</div>
              <p className="text-teal-700 font-medium">Skin Consultation</p>
              <p className="text-teal-500 text-xs mt-1">start your journey</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.beforeAfter as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Real Transformations";
  const description = section?.description as string ?? "See the difference clinical skincare makes";
  const items = section?.items as Array<{ name: string; duration: string }> ?? [
    { name: "Acne Recovery", duration: "12 weeks" },
    { name: "Hyperpigmentation", duration: "8 weeks" },
    { name: "Fine Lines", duration: "6 weeks" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Results</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-3 relative overflow-hidden`}>
                <div className="absolute inset-0 flex">
                  <div className="flex-1 border-r border-white/30 flex items-center justify-center">
                    <span className="text-xs font-semibold text-teal-700 bg-white/60 px-2 py-0.5 rounded">Before</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <span className="text-xs font-semibold text-teal-700 bg-white/60 px-2 py-0.5 rounded">After</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{r.name}</h3>
              <p className="text-xs text-gray-400">{r.duration}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Esthetician({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Products", href: "#" },
            { label: "Consult", href: "#" },
            { label: "Results", href: "#" },
          ],
        },
        newsletter: {
          title: "Skin Care Insights",
          subtitle: "Expert tips, product launches, and treatment specials.",
          placeholder: "Your email",
        },
        footer: {
          description: "Clinical skincare, radiant results.",
          groups: [
            { title: "Services", links: ["Facials", "Peels", "Microneedling", "Acne Treatment"] },
            { title: "Products", links: ["Cleansers", "Serums", "Moisturizers", "SPF"] },
            { title: "Info", links: ["About", "FAQ", "Insurance", "Contact"] },
          ],
          socials: ["Instagram", "Facebook", "YouTube"],
          copyright: "\u00a9 2026 Esthetician. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceCards category={category.slug} variantId={variant.id} />
      <ProductLine category={category.slug} variantId={variant.id} />
      <ConsultationBooking category={category.slug} variantId={variant.id} />
      <BeforeAfter category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("beauty", "esthetician", Esthetician);
