import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Est. 1972";
  const headlineFirst = hero?.headlineFirst as string ?? "Create Without";
  const headlineAccent = hero?.headlineAccent as string ?? "Boundaries";
  const description = hero?.description as string ?? "A vibrant community of artists exploring painting, sculpture, printmaking, and digital art.";
  const primaryCta = hero?.primaryCta as string ?? "View Portfolio";
  const secondaryCta = hero?.secondaryCta as string ?? "Our Studios";
  const features = hero?.features as string[] ?? ["12 Studios", "40+ Faculty", "Annual Showcase"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 text-amber-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-amber-400">{headlineAccent}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-amber-500 hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-500 border border-amber-200 hover:border-amber-300 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string, i: number) => (
                <span key={i} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-amber-200 via-orange-100 to-amber-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-amber-700 font-semibold text-sm">Express Yourself</p>
                  <p className="text-amber-500 text-xs mt-1">Art has no limits here</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-amber-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-amber-500">300+</div>
                  <div className="text-[10px] text-amber-300">Artists</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PortfolioGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.portfolioGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Student & Faculty Work";
  const subtitle = section?.subtitle as string ?? "Explore the depth of talent in our community";
  const cta = section?.cta as string ?? "Full Gallery →";
  const portfolioItems = section?.portfolio as Array<{ title: string; medium: string; size: string }> ?? [
    { title: "Abstract Horizons", medium: "Oil on Canvas", size: "48×36in" },
    { title: "Urban Reflections", medium: "Mixed Media", size: "36×48in" },
    { title: "Botanical Dreams", medium: "Watercolor", size: "24×36in" },
    { title: "Steel & Stone", medium: "Sculpture", size: "72×24in" },
    { title: "Digital Landscapes", medium: "Digital Print", size: "40×30in" },
    { title: "Portrait Studies", medium: "Charcoal", size: "24×18in" },
    { title: "Kinetic Forms", medium: "Installation", size: "Variable" },
    { title: "Textile Stories", medium: "Fiber Art", size: "60×48in" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-amber-500 hover:text-amber-600 transition-colors">{cta}</a>
        </motion.div>
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {portfolioItems.map((item: { title: string; medium: string; size: string }, i: number) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`break-inside-avoid rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 p-6 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-[5/6]"}`}>
              <div className="h-full flex flex-col justify-end">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                <p className="text-xs text-amber-500 font-medium">{item.medium}</p>
                <p className="text-xs text-gray-400">{item.size}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExhibitionCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.exhibitionCalendar as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Exhibition Calendar";
  const subtitle = section?.subtitle as string ?? "Plan your visit to our rotating gallery spaces";
  const exhibitions = section?.exhibitions as Array<{ date: string; title: string; location: string; desc: string }> ?? [
    { date: "Jul 8 – Aug 20", title: "Emerging Voices: Class of 2026", location: "Main Gallery", desc: "Graduating student thesis exhibition featuring works across all media" },
    { date: "Aug 25 – Sep 30", title: "Abstract Realities", location: "East Wing", desc: "Faculty group exhibition exploring abstraction in contemporary practice" },
    { date: "Oct 5 – Nov 15", title: "Art & Technology", location: "Digital Lab Gallery", desc: "Interactive digital installations and new media works" },
    { date: "Nov 20 – Jan 5", title: "Annual Juried Show", location: "All Galleries", desc: "Open call exhibition juried by leading art critics and curators" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Exhibitions</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exhibitions.map((ex: { date: string; title: string; location: string; desc: string }, i: number) => (
            <motion.div key={ex.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-amber-100 shadow-sm">
              <span className="text-xs font-semibold text-amber-500 tracking-wide">{ex.date}</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-1">{ex.title}</h3>
              <p className="text-xs text-gray-400 mb-2">{ex.location}</p>
              <p className="text-sm text-gray-500">{ex.desc}</p>
              <a href="#" className="mt-3 inline-block text-xs font-medium text-amber-500 hover:text-amber-600">Learn More →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioSpaces({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.studioSpaces as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Studio Spaces";
  const subtitle = section?.subtitle as string ?? "Professional-grade facilities built for creative exploration";
  const studios = section?.studios as Array<{ name: string; desc: string; capacity: string }> ?? [
    { name: "Painting Studio", desc: "Natural light studio with easels and wash stations", capacity: "24 artists" },
    { name: "Sculpture Lab", desc: "Fully equipped with clay, wood, metal & plaster stations", capacity: "16 artists" },
    { name: "Printmaking", desc: "Presses for etching, screen printing & relief printing", capacity: "12 artists" },
    { name: "Digital Media Lab", desc: "Workstations with Adobe Creative Suite & Wacom tablets", capacity: "20 artists" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Studios</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {studios.map((s: { name: string; desc: string; capacity: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{s.desc}</p>
              <span className="text-xs text-amber-500 font-medium">{s.capacity}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidencyProgram({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.residencyProgram as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Artist Residency Programs";
  const subtitle = section?.subtitle as string ?? "Dedicated time and space to create your best work";
  const residencies = section?.residencies as Array<{ name: string; duration: string; support: string; focus: string }> ?? [
    { name: "Emerging Artist Residency", duration: "3 months", support: "$5,000 stipend + studio", focus: "Early-career artists developing their practice" },
    { name: "International Exchange", duration: "6 months", support: "Travel + accommodation + materials", focus: "Collaboration with partner schools abroad" },
    { name: "Community Artist-in-Residence", duration: "4 months", support: "$8,000 stipend + materials budget", focus: "Public art projects engaging local communities" },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold mb-2 block">Residencies</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {residencies.map((r: { name: string; duration: string; support: string; focus: string }, i: number) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-amber-100 shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 mb-1">{r.name}</h3>
              <div className="flex gap-3 mb-3 text-xs">
                <span className="inline-flex px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-medium">{r.duration}</span>
                <span className="inline-flex px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 font-medium">{r.support}</span>
              </div>
              <p className="text-sm text-gray-500">{r.focus}</p>
              <a href="#" className="mt-4 inline-block text-xs font-medium text-amber-500 hover:text-amber-600">Apply Now →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FineArtsSchool({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Portfolio", href: "#" },
            { label: "Exhibitions", href: "#" },
            { label: "Studios", href: "#" },
            { label: "Residencies", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Art & Inspiration Delivered",
          subtitle: "Weekly exhibition updates, artist features, and studio news straight to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Create without boundaries — since 1972.",
          groups: [
            { title: "Programs", links: ["Painting", "Sculpture", "Printmaking", "Digital Art"] },
            { title: "Resources", links: ["Portfolio", "Exhibitions", "Studios", "Residencies"] },
            { title: "Contact", links: ["(555) 345-6789", "hello@finearts.edu", "789 Gallery Blvd", "Mon–Fri 8am–8pm"] },
          ],
          socials: ["Instagram", "Artsy", "Behance"],
          copyright: "© 2026 FineArts School. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <PortfolioGallery category={category.slug} variantId={variant.id} />
      <ExhibitionCalendar category={category.slug} variantId={variant.id} />
      <StudioSpaces category={category.slug} variantId={variant.id} />
      <ResidencyProgram category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("music-arts", "fine-arts", FineArtsSchool);
