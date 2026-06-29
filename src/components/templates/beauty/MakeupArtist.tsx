import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Art of";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Makeup";
  const description = hero?.description as string ?? "Professional makeup artistry for every occasion. From natural glow to editorial glam.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Session";
  const secondaryCta = hero?.secondaryCta as string ?? "View Portfolio";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-300 hover:to-pink-400 transition-all shadow-lg shadow-purple-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-purple-600 border border-purple-200 hover:border-purple-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-purple-100 via-pink-50 to-purple-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-purple-200 via-pink-100 to-purple-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">💄</div>
                  <p className="text-purple-700 font-medium">Professional Artistry</p>
                  <p className="text-purple-500 text-xs mt-1">glam · bridal · editorial</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-purple-100 to-pink-50", "from-pink-100 to-purple-50", "from-purple-200 to-pink-100", "from-pink-200 to-purple-100", "from-purple-50 to-pink-100", "from-pink-100 to-purple-200"];

function PortfolioGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portfolioGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Before & After";
  const description = section?.description as string ?? "A glimpse of the transformations";
  const items = section?.items as Array<{ name: string; type: string }> ?? [
    { name: "Natural Glow", type: "Everyday" },
    { name: "Bridal Elegance", type: "Bridal" },
    { name: "Editorial Edge", type: "Editorial" },
    { name: "Evening Glam", type: "Event" },
    { name: "Soft Romance", type: "Bridal" },
    { name: "Bold & Bright", type: "Editorial" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-purple-500 mb-2 block">Portfolio</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-3 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white/70 backdrop-blur text-[10px] font-medium text-gray-600">{p.type}</div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/20 to-transparent">
                  <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicePackages({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.servicePackages as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Service Packages";
  const items = section?.items as Array<{ name: string; price: string; desc: string; features: string[] }> ?? [
    { name: "Natural Look", price: "$85", desc: "Light foundation, brows, mascara, and lip.", features: ["30 min session", "Skin prep", "Custom shade match"] },
    { name: "Full Glam", price: "$150", desc: "Full face with contour, lashes, and bold lip.", features: ["60 min session", "False lashes", "Touch-up kit"] },
    { name: "Editorial", price: "$250", desc: "Avant-garde looks for photoshoots and events.", features: ["90 min session", "Skin prep & prime", "Custom design", "Touch-up kit"] },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-purple-500 mb-2 block">Packages</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-white p-6 border border-gray-100 ${i === 1 ? "ring-2 ring-purple-300 shadow-lg" : ""}`}>
              {i === 1 && <span className="text-[10px] font-semibold tracking-widest uppercase text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full mb-3 inline-block">Most Popular</span>}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-2xl font-bold text-purple-500 mb-1">{p.price}</p>
              <p className="text-xs text-gray-400 mb-4">{p.desc}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-purple-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center w-full px-6 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-300 hover:to-pink-400 transition-all">Book Now</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BridalBookings({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bridalBookings as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Bridal Makeup Packages";
  const description = section?.description as string ?? "Your wedding day deserves artistry that lasts. Includes trial session, day-of application, and touch-up kit.";
  const features = section?.features as Array<{ icon: string; title: string; desc: string }> ?? [
    { icon: "\uD83D\uDC8D", title: "Bridal Trial", desc: "Pre-wedding consultation and trial look" },
    { icon: "\uD83D\uDC70", title: "Wedding Day", desc: "Full bridal application with touch-ups" },
    { icon: "\uD83D\uDC6F\u200D\u2640\uFE0F", title: "Bridal Party", desc: "Discounted packages for the whole party" },
  ];
  const cta = section?.cta as string ?? "Inquire About Bridal";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-purple-500 mb-2 block">Bridal</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="space-y-4 mb-6">
              {features.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-300 hover:to-pink-400 transition-all shadow-lg shadow-purple-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-purple-100 via-pink-50 to-purple-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">\uD83D\uDC8D</div>
              <p className="text-purple-700 font-medium">Bridal Artistry</p>
              <p className="text-purple-500 text-xs mt-1">for your perfect day</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductList({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productList as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Favorites & Essentials";
  const items = section?.items as Array<{ name: string; brand: string; price: string }> ?? [
    { name: "Foundation", brand: "Luminous Silk", price: "$52" },
    { name: "Eyeshadow Palette", brand: "Neutral Nudes", price: "$65" },
    { name: "Lip Kit", brand: "Velvet Matte", price: "$28" },
    { name: "Setting Spray", brand: "Lock & Go", price: "$22" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-purple-500 mb-2 block">Products</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-purple-500 hover:text-purple-600 transition-colors">Shop All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-3 relative overflow-hidden flex items-center justify-center`}>
                <span className="text-4xl">{["\uD83D\uDC84", "\uD83C\uDFA8", "\uD83D\uDC8B", "\uD83D\uDCA7"][i]!}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-xs text-gray-400">{p.brand}</p>
              <p className="text-sm text-purple-500">{p.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MakeupArtist({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Portfolio", href: "#" },
            { label: "Packages", href: "#" },
            { label: "Bridal", href: "#" },
            { label: "Products", href: "#" },
          ],
        },
        newsletter: {
          title: "Get Beauty Tips & Offers",
          subtitle: "Tutorials, new looks, and exclusive package deals.",
          placeholder: "Your email",
        },
        footer: {
          description: "Professional makeup artistry for every occasion.",
          groups: [
            { title: "Services", links: ["Bridal", "Editorial", "Everyday", "Events"] },
            { title: "Learn", links: ["Blog", "Tutorials", "FAQ", "Glossary"] },
            { title: "Connect", links: ["Instagram", "YouTube", "Pinterest", "Contact"] },
          ],
          socials: ["Instagram", "YouTube", "TikTok"],
          copyright: "\u00a9 2026 MakeupArtist. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <PortfolioGallery category={category.slug} variantId={variant.id} />
      <ServicePackages category={category.slug} variantId={variant.id} />
      <BridalBookings category={category.slug} variantId={variant.id} />
      <ProductList category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("beauty", "makeup", MakeupArtist);
