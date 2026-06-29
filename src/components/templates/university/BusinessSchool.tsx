import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Sterling Business School · Where Leaders Are Made";
  const headlineFirst = hero?.headlineFirst as string ?? "Shape the";
  const headlineAccent = hero?.headlineAccent as string ?? "Future";
  const headlineLast = hero?.headlineLast as string ?? "of Business.";
  const description = hero?.description as string ?? "A world-class business school developing visionary leaders through rigorous academics, executive insight, and global perspective.";
  const primaryCta = hero?.primaryCta as string ?? "Explore MBA Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "View Brochure";
  const features = hero?.features as string[] ?? ["🏆 #12 Global Ranking", "🌍 40K+ Alumni", "💼 96% Placement"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 via-[#0a0a0f] to-orange-900/10" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-amber-500/[0.03] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-zinc-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {badge}
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.9] mb-4">
              {headlineFirst}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500">{headlineAccent}</span>
              <br />
              <span className="text-zinc-600">{headlineLast}</span>
            </h1>
            <p className="text-base text-zinc-500 max-w-sm mt-4 mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all uppercase tracking-wider">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-zinc-400 border border-white/10 hover:border-white/20 transition-all uppercase tracking-wider">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-zinc-600">
              {features.map((f: string, i: number) => (
                <span key={i}>{f}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-800/30 to-orange-900/20 rotate-12 border border-white/[0.04]" />
              <div className="absolute inset-4 rounded-[1.8rem] bg-gradient-to-br from-amber-700/30 to-orange-800/20 -rotate-6 border border-white/[0.04]" />
              <div className="absolute inset-8 rounded-[1.5rem] bg-gradient-to-br from-amber-600/30 to-orange-700/20 border border-white/[0.04] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">💼</div>
                  <p className="text-amber-300 font-medium text-sm">Leaders Made Here</p>
                  <p className="text-zinc-500 text-xs mt-1">Est. 1928</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MBAPrograms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.mbaPrograms as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "World-Class Programs";
  const subtitle = section?.subtitle as string ?? "Rigorously designed curricula for every stage of your career";
  const cta = section?.cta as string ?? "All Programs →";
  const programs = section?.programs as Array<{ name: string; duration: string; format: string; desc: string }> ?? [
    { name: "Full-Time MBA", duration: "2 Years", format: "On-Campus", desc: "Immerse yourself in a transformative, cohort-based experience with global consulting projects." },
    { name: "Executive MBA", duration: "18 Months", format: "Weekend Hybrid", desc: "Designed for senior leaders balancing career advancement with professional commitments." },
    { name: "Part-Time MBA", duration: "3 Years", format: "Evening/Online", desc: "Flexible format for working professionals seeking to accelerate their career trajectory." },
    { name: "Global MBA", duration: "2 Years", format: "Multi-Campus", desc: "Study across three continents with immersive rotations in London, Singapore, and São Paulo." },
    { name: "Master of Finance", duration: "1 Year", format: "On-Campus", desc: "Intensive quantitative finance program with CFA-track curriculum and trading floor access." },
    { name: "Master of Analytics", duration: "1 Year", format: "Hybrid", desc: "Data-driven decision-making with AI, machine learning, and business intelligence specialization." },
  ];
  const icons = ["📚", "👔", "⚡", "🌍", "📈", "🤖"];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">MBA Programs</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {programs.map((p: { name: string; duration: string; format: string; desc: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }}
              className="group cursor-pointer p-6 rounded-2xl bg-gradient-to-br from-amber-900/10 to-orange-900/10 border border-white/[0.04] relative overflow-hidden">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-white">{p.name}</h3>
              <div className="flex items-center gap-2 mt-1 mb-2">
                <span className="text-[11px] text-zinc-500">{p.duration}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span className="text-[11px] text-zinc-500">{p.format}</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExecutiveEducation({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.executiveEducation as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Elevate Your Leadership";
  const description = section?.description as string ?? "Executive programs designed for senior professionals and C-suite leaders seeking to sharpen their strategic edge.";
  const cta = section?.cta as string ?? "Explore Executive Programs";
  const programs = section?.programs as Array<{ title: string; duration: string }> ?? [
    { title: "Advanced Management Program", duration: "6 Weeks" },
    { title: "Leadership Excellence", duration: "4 Weeks" },
    { title: "Digital Transformation", duration: "3 Weeks" },
    { title: "Strategic Negotiation", duration: "2 Weeks" },
    { title: "Financial Leadership", duration: "4 Weeks" },
    { title: "Innovation Strategy", duration: "3 Weeks" },
  ];
  const icons = ["🎯", "👥", "💡", "🤝", "📊", "🚀"];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Executive Education</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {programs.map((p: { title: string; duration: string }, i: number) => (
                <motion.div key={p.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06, ease }} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <span className="text-lg">{icons[i]}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                    <p className="text-[11px] text-zinc-500">{p.duration}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all uppercase tracking-wider">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-900/20 to-orange-900/10 border border-white/[0.04] flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">👔</span>
                <p className="text-amber-300 font-semibold">Transform Your Career</p>
                <p className="text-zinc-500 text-sm mt-1">Cohort starts quarterly</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AlumniSuccess({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.alumniSuccess as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Leaders Across Industries";
  const subtitle = section?.subtitle as string ?? "Our 40,000+ alumni are shaping the world from boardrooms to startups";
  const cta = section?.cta as string ?? "Alumni Network →";
  const alumni = section?.alumni as Array<{ name: string; title: string; era: string; story: string }> ?? [
    { name: "Elena Vasquez", title: "CEO, Meridian Capital Group", era: "MBA 2005", story: "From investment analyst to leading a $12B private equity firm." },
    { name: "David Okonkwo", title: "CTO, Pulse Technologies", era: "MBA 2010", story: "Founded two startups before becoming CTO of a Fortune 500 company." },
    { name: "Priya Sharma", title: "Managing Partner, Aurora Ventures", era: "EMBA 2015", story: "Left a VP role to launch her own venture capital fund." },
    { name: "James Mitchell", title: "President, Pacific Industries", era: "MBA 1998", story: "Transformed a regional manufacturer into a global enterprise." },
    { name: "Aisha Al-Rashid", title: "Director, UN Development", era: "MPA 2012", story: "Leading sustainable development initiatives across Southeast Asia." },
    { name: "Michael Chen", title: "Founder, Nexus Robotics", era: "MBA 2018", story: "Raised $200M for AI-powered logistics automation." },
  ];
  const icons = ["💼", "🚀", "📈", "🏭", "🌍", "🤖"];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Alumni Success</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {alumni.map((a: { name: string; title: string; era: string; story: string }, i: number) => (
            <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }}
              className="group cursor-pointer p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-white">{a.name}</h3>
              <p className="text-sm text-amber-400">{a.title}</p>
              <p className="text-xs text-zinc-600 mt-1">{a.era}</p>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">{a.story}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CorporatePartners({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.corporatePartners as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Trusted by Industry Leaders";
  const subtitle = section?.subtitle as string ?? "Collaborating with the world's most influential organizations";
  const partners = section?.partners as Array<{ name: string; tier: string }> ?? [
    { name: "Goldman Sachs", tier: "Strategic Partner" },
    { name: "McKinsey & Co", tier: "Strategic Partner" },
    { name: "Google", tier: "Innovation Partner" },
    { name: "Deloitte", tier: "Strategic Partner" },
    { name: "Amazon", tier: "Innovation Partner" },
    { name: "JPMorgan Chase", tier: "Strategic Partner" },
    { name: "Boston Consulting Group", tier: "Strategic Partner" },
    { name: "Microsoft", tier: "Innovation Partner" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Corporate Partners</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((p: { name: string; tier: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }}
              className="group cursor-pointer p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] text-center">
              <h3 className="text-sm font-semibold text-white">{p.name}</h3>
              <p className="text-[11px] text-amber-400 mt-1">{p.tier}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BusinessSchool({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "MBA Programs", href: "#" },
            { label: "Executive Ed", href: "#" },
            { label: "Alumni", href: "#" },
            { label: "Partners", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Sterling Insights",
          subtitle: "Weekly briefings on leadership, markets, and executive strategy from our faculty and global alumni.",
          placeholder: "Your email",
        },
        footer: {
          description: "Shaping business leaders who make a difference. Est. 1928.",
          groups: [
            { title: "Programs", links: ["Full-Time MBA", "Executive MBA", "Part-Time MBA", "Master Degrees"] },
            { title: "Executive Ed", links: ["Programs", "Custom Solutions", "Online Learning", "Certificates"] },
            { title: "Community", links: ["Alumni", "Corporate Partners", "Events", "Careers"] },
          ],
          socials: ["LinkedIn", "Twitter", "Instagram"],
          copyright: "© 2026 Sterling Business School. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <MBAPrograms category={category.slug} variantId={variant.id} />
      <ExecutiveEducation category={category.slug} variantId={variant.id} />
      <AlumniSuccess category={category.slug} variantId={variant.id} />
      <CorporatePartners category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("university", "business", BusinessSchool);
