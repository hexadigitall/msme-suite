import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const season = hero?.season as string ?? "Spring/Summer 2026";
  const issueNo = hero?.issueNo as string ?? "Issue No. 12";
  const description = hero?.description as string ?? "Volume, structure, and the art of proportion. The season's definitive looks, captured by Mario Sorrenti.";
  const primaryCta = hero?.primaryCta as string ?? "Explore the Story";
  const readTime = hero?.readTime as string ?? "32 min read";
  return (
    <section className="relative min-h-screen flex items-end bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-gray-900 to-pink-900/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: "32px 32px" }} />
      <div className="relative max-w-7xl mx-auto px-8 w-full pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-center gap-4 text-xs tracking-[0.25em] uppercase text-white/40 mb-6">
              <span>{season}</span>
              <span className="w-px h-3 bg-white/20" />
              <span>{issueNo}</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight leading-[0.85]">
              The New
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-rose-300">Silhouette</span>
            </h1>
            <p className="text-lg text-white/40 max-w-md mt-6 leading-relaxed">
              {description}
            </p>
            <div className="flex items-center gap-6 mt-10">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/30 pb-0.5 hover:border-white transition-all">
                {primaryCta}
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <span className="text-white/20 text-xs">{readTime}</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }} className="hidden lg:block">
            <div className="max-w-sm ml-auto">
              <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-rose-500/20 border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/10 text-8xl font-bold italic">SS26</div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900 to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                      <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm text-white/80 font-medium">Film by Mario Sorrenti</div>
                      <div className="text-xs text-white/40">11:24 · Watch now</div>
                    </div>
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

function FeaturedStory({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.featuredStory as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Feature Story";
  const headline = section?.headline as string ?? "The Art of Draping";
  const description = section?.description as string ?? "In an era defined by speed, a new generation of designers is slowing down. They're returning to the fundamentals of fabric and form — draping, pleating, and sculpting garments by hand.";
  const primaryCta = section?.primaryCta as string ?? "Read the Story";
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:col-span-7">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-purple-100 via-pink-50 to-rose-100 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl text-purple-200/50 font-light italic">SS26</span>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }} className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs tracking-[0.25em] uppercase text-purple-600 mb-4">{badge}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-[1.05] mb-6">
              {headline.split(",")[0]},
              <br />
              <span className="italic">{headline.split(",")[1]?.trim() ?? "Draping"}</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              {description}
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 border-b border-gray-300 pb-0.5 w-fit hover:border-gray-900 transition-all">
              {primaryCta}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PullQuote({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pullQuote as Record<string, unknown> | undefined;
  const quote = section?.quote as string ?? "Fashion is not something that exists in dresses only. Fashion is in the sky, in the street; fashion has to do with ideas, the way we live, what is happening.";
  const author = section?.author as string ?? "Coco Chanel";
  const role = section?.role as string ?? "Designer, Founder of Chanel";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="text-6xl text-purple-300 font-serif leading-none">&ldquo;</span>
          <blockquote className="text-3xl md:text-4xl text-gray-900 font-light leading-[1.3] -mt-4">
            {quote}
          </blockquote>
          <div className="mt-8">
            <p className="text-sm font-semibold text-gray-700">— {author}</p>
            <p className="text-xs text-gray-400 mt-1">{role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CollectionGrid({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.collectionGrid as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Spring/Summer 2026";
  const collections = section?.items as Array<{ name: string; label: string }> ?? [
    { name: "Evening Wear", label: "12 looks" },
    { name: "Day Dressing", label: "18 looks" },
    { name: "Tailoring", label: "14 looks" },
    { name: "Accessories", label: "24 pieces" },
  ];
  const gradients = ["from-purple-200 to-pink-200", "from-rose-200 to-orange-200", "from-gray-200 to-slate-200", "from-amber-200 to-yellow-200"];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.25em] uppercase text-purple-600 mb-3 block">The Collections</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {collections.map((c, i) => (
            <motion.a key={c.name} href="#" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -6 }} className="group block">
              <div className={`aspect-[3/4] rounded-3xl bg-gradient-to-br ${gradients[i]} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-gray-900">{c.name}</h3>
                  <p className="text-sm text-gray-600">{c.label}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Picks({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.picks as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Editor's Pick";
  const heading = section?.heading as string ?? "The Season's Finest";
  const picks = section?.items as Array<{ name: string; price: string; designer: string }> ?? [
    { name: "Structured Shoulder Blazer", price: "$1,890", designer: "Maison Laurent" },
    { name: "Pleated Midi Dress", price: "$1,450", designer: "Aurora Studio" },
    { name: "Wide-Leg Trousers", price: "$980", designer: "Studio Nino" },
  ];
  const gradients = ["from-gray-100 to-slate-200", "from-purple-100 to-pink-200", "from-stone-100 to-neutral-200"];
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
          <span className="text-xs tracking-[0.25em] uppercase text-purple-600 mb-3 block">{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {picks.map((p, i) => (
            <motion.a key={p.name} href="#" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -4 }} className="group block">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${gradients[i]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
                  <p className="text-xs text-gray-400">{p.designer}</p>
                </div>
                <span className="text-sm font-medium text-gray-900">{p.price}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Editorial({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Collections", href: "#" },
            { label: "Runway", href: "#" },
            { label: "Stories", href: "#" },
            { label: "Beauty", href: "#" },
          ],
          megaMenu: [
            { title: "Collections", items: ["Spring/Summer 2026", "Fall/Winter 2025", "Cruise 2026", "Pre-Fall 2025"] },
            { title: "Runway", items: ["Live Shows", "Backstage", "Front Row", "Archives"] },
            { title: "Stories", items: ["Interviews", "Features", "Photography", "Film"] },
            { title: "Beauty", items: ["Skincare", "Makeup", "Fragrance", "Wellness"] },
          ],
        },
        newsletter: {
          title: "The Editorial Edit",
          subtitle: "Weekly stories, collection previews, and curated edits from our editors.",
        },
        footer: {
          description: "The definitive fashion journal. Since 2024.",
          groups: [
            { title: "Sections", links: ["Fashion", "Runway", "Beauty", "Culture", "Film"] },
            { title: "Magazine", links: ["Current Issue", "Archive", "Subscribe", "App"] },
            { title: "Connect", links: ["Instagram", "Twitter", "TikTok", "YouTube"] },
            { title: "Info", links: ["About", "Careers", "Advertising", "Contact"] },
          ],
          socials: ["Instagram", "Twitter", "TikTok", "YouTube"],
          copyright: "© 2026 Editorial Magazine. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <FeaturedStory category={category.slug} variantId={variant.id} />
      <PullQuote category={category.slug} variantId={variant.id} />
      <CollectionGrid category={category.slug} variantId={variant.id} />
      <Picks category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("fashion", "editorial", Editorial);
