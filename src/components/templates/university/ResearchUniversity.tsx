import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "R1 Research University · Global Impact";
  const headlineFirst = hero?.headlineFirst as string ?? "Discover.";
  const headlineSecond = hero?.headlineSecond as string ?? "Innovate.";
  const headlineThird = hero?.headlineThird as string ?? "Lead.";
  const description = hero?.description as string ?? "A world-class research university where groundbreaking discoveries meet real-world impact. 200+ research centers across every discipline.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Research";
  const secondaryCta = hero?.secondaryCta as string ?? "View Publications";
  const features = hero?.features as string[] ?? ["200+ Labs", "45K Students", "$2.3B R&D"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-sky-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-200/30 via-indigo-100/20 to-transparent" />
      <div className="absolute top-24 left-20 w-20 h-20 rounded-full bg-sky-200/20 animate-pulse" />
      <div className="absolute bottom-32 right-16 w-16 h-16 rounded-full bg-indigo-200/20 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-sky-700 bg-sky-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-indigo-600">{headlineSecond}</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-indigo-600">{headlineThird}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-sky-500/25 bg-sky-500 hover:bg-sky-600">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-sky-600 border border-sky-200 hover:border-sky-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-sky-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">🔬</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-indigo-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🌍</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-sky-100 via-indigo-50 to-sky-200 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky-200 via-indigo-100 to-sky-300 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-sky-300 via-indigo-200 to-sky-400 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧪</div>
                  <p className="text-sky-900 font-medium text-sm">Where Discovery Begins</p>
                  <p className="text-sky-700 text-xs mt-1">200+ research centers</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ResearchLabs({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.researchLabs as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Centers of Excellence";
  const subtitle = section?.subtitle as string ?? "200+ research labs pushing the boundaries of knowledge";
  const cta = section?.cta as string ?? "All Labs →";
  const labs = section?.labs as Array<{ name: string; desc: string }> ?? [
    { name: "AI & Machine Learning Lab", desc: "Neural networks, deep learning, and ethical AI frameworks" },
    { name: "Quantum Computing Center", desc: "Quantum algorithms, error correction, and hardware" },
    { name: "Climate Research Institute", desc: "Climate modeling, renewable energy, and sustainability" },
    { name: "Genomics & Bioengineering", desc: "CRISPR, synthetic biology, and personalized medicine" },
    { name: "Space Sciences Lab", desc: "Astrophysics, planetary science, and satellite tech" },
    { name: "Neuroscience Institute", desc: "Brain mapping, cognition, and neural interfaces" },
  ];
  const icons = ["🤖", "⚛️", "🌱", "🧬", "🚀", "🧠"];
  const gradients = [
    "from-sky-100 to-indigo-50", "from-indigo-100 to-sky-50",
    "from-sky-100 to-indigo-50", "from-indigo-100 to-sky-50",
    "from-sky-100 to-indigo-50", "from-indigo-100 to-sky-50",
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Research Labs</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {labs.map((l: { name: string; desc: string }, i: number) => (
            <motion.div key={l.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-100">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{l.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{l.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PublicationFeed({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.publicationFeed as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Latest Research";
  const subtitle = section?.subtitle as string ?? "Peer-reviewed publications from our faculty and labs";
  const cta = section?.cta as string ?? "All Publications →";
  const articles = section?.articles as Array<{ title: string; journal: string; date: string; tag: string }> ?? [
    { title: "Quantum Error Correction Breakthrough Could Enable Fault-Tolerant Computing", journal: "Nature Physics", date: "June 2026", tag: "Physics" },
    { title: "Novel AI Model Predicts Protein Folding with 99.2% Accuracy", journal: "Science", date: "May 2026", tag: "AI" },
    { title: "Global Climate Tipping Points May Arrive Earlier Than Projected", journal: "Nature Climate Change", date: "May 2026", tag: "Climate" },
    { title: "New CRISPR Technique Enables Precision Gene Editing in Neurons", journal: "Cell", date: "April 2026", tag: "Genomics" },
    { title: "JWST Data Reveals Unexpected Galaxy Formation in Early Universe", journal: "Astrophysical Journal", date: "April 2026", tag: "Space" },
    { title: "Brain-Computer Interface Restores Speech for ALS Patients", journal: "New England Journal of Medicine", date: "March 2026", tag: "Neuroscience" },
  ];
  const gradients = [
    "from-sky-200 to-indigo-100", "from-indigo-200 to-sky-100",
    "from-sky-200 to-indigo-100", "from-indigo-200 to-sky-100",
    "from-sky-200 to-indigo-100", "from-indigo-200 to-sky-100",
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Publications</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {articles.map((a: { title: string; journal: string; date: string; tag: string }, i: number) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${gradients[i]} p-5 flex flex-col justify-between relative overflow-hidden`}>
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-sky-700">{a.tag}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-1">{a.title}</h3>
                  <p className="text-[11px] text-gray-500">{a.journal} · {a.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InnovationHub({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.innovationHub as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "From Lab to World";
  const description = section?.description as string ?? "Our innovation ecosystem transforms research into real-world solutions through startup incubation, technology transfer, and industry partnerships.";
  const cta = section?.cta as string ?? "Explore Innovation";
  const hubs = section?.hubs as Array<{ name: string; desc: string; stat: string }> ?? [
    { name: "Startup Incubator", desc: "Faculty and student ventures from lab to market", stat: "120+ startups launched" },
    { name: "Technology Transfer", desc: "Patent filing, licensing, and industry partnerships", stat: "450+ patents filed" },
    { name: "Maker Space", desc: "Prototyping lab with 3D printers, CNC, and electronics", stat: "8,000 sq ft facility" },
    { name: "Data Science Hub", desc: "High-performance computing and data analytics services", stat: "50+ research groups supported" },
  ];
  const icons = ["💡", "📄", "🔧", "📊"];
  const visualTitle = section?.visualTitle as string ?? "Innovation in Action";
  const visualSubtitle = section?.visualSubtitle as string ?? "120+ startups, 450+ patents";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Innovation Hub</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-4">
              {hubs.map((h: { name: string; desc: string; stat: string }, i: number) => (
                <motion.div key={h.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08, ease }} className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100">
                  <span className="text-xl">{icons[i]}</span>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900">{h.name}</h3>
                    <p className="text-xs text-gray-500">{h.desc}</p>
                  </div>
                  <span className="text-xs font-medium text-sky-600 whitespace-nowrap">{h.stat}</span>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-sky-500/25 bg-sky-500 hover:bg-sky-600">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-sky-100 via-indigo-50 to-sky-200 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">💡</span>
                <p className="text-sky-800 font-semibold">{visualTitle}</p>
                <p className="text-sky-600 text-sm mt-1">{visualSubtitle}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GlobalPartners({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.globalPartners as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Collaborating Worldwide";
  const subtitle = section?.subtitle as string ?? "Joint research initiatives with leading institutions across 5 continents";
  const partners = section?.partners as Array<{ name: string; country: string }> ?? [
    { name: "ETH Zurich", country: "Switzerland" },
    { name: "University of Tokyo", country: "Japan" },
    { name: "Max Planck Society", country: "Germany" },
    { name: "Tsinghua University", country: "China" },
    { name: "University of Cambridge", country: "United Kingdom" },
    { name: "MIT", country: "United States" },
  ];
  const icons = ["🇨🇭", "🇯🇵", "🇩🇪", "🇨🇳", "🇬🇧", "🇺🇸"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sky-500 mb-2 block">Global Partnerships</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {partners.map((p: { name: string; country: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <span className="text-4xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{p.country}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ResearchUniversity({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Research", href: "#" },
            { label: "Publications", href: "#" },
            { label: "Innovation", href: "#" },
            { label: "Partners", href: "#" },
          ],
          cta: { label: "Research Portal", href: "#" },
          search: true,
        },
        newsletter: {
          title: "Nova Research Digest",
          subtitle: "Monthly highlights of breakthrough research, funding opportunities, and campus innovation news.",
          placeholder: "Your email",
        },
        footer: {
          description: "A world-class research university where discovery meets impact.",
          groups: [
            { title: "Research", links: ["Labs", "Publications", "Funding", "Facilities"] },
            { title: "Innovation", links: ["Startups", "Tech Transfer", "Partnerships", "Makerspace"] },
            { title: "About", links: ["History", "Leadership", "Careers", "Contact"] },
          ],
          socials: ["Twitter", "LinkedIn", "YouTube"],
          copyright: "© 2026 Nova Research University. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ResearchLabs category={category.slug} variantId={variant.id} />
      <PublicationFeed category={category.slug} variantId={variant.id} />
      <InnovationHub category={category.slug} variantId={variant.id} />
      <GlobalPartners category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("university", "research", ResearchUniversity);
