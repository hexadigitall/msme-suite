import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#78716c";
const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Boarding Academy · Est. 1920";
  const headline = hero?.headline as string ?? "Home. School. Community.";
  const [head1, head2, head3] = headline.includes(". ") ? headline.split(". ") : [headline, "", ""];
  const description = hero?.description as string ?? "A prestigious boarding academy where academic excellence meets tradition. Discover a community that feels like family.";
  const primaryCta = hero?.primaryCta as string ?? "Take Virtual Tour";
  const secondaryCta = hero?.secondaryCta as string ?? "Request Info";
  const features = (hero?.features as string[]) ?? ["186-acre campus", "30+ countries", "100+ years"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-stone-900 via-[#0a0a0f] to-zinc-900" />
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-white/[0.02] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-zinc-500 mb-6">
              <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
              {badge}
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.9] mb-4">
              {head1}
              <br />
              <span className="text-stone-500">{head2}.</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-stone-400 to-zinc-300">{head3}</span>
            </h1>
            <p className="text-base text-zinc-500 max-w-sm mt-4 mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all uppercase tracking-wider">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-zinc-400 border border-white/10 hover:border-white/20 transition-all uppercase tracking-wider">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-zinc-600">
              {features.map((f, i) => (
                <span key={f}>{f}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-stone-800 to-zinc-900 rotate-12 border border-white/[0.04]" />
              <div className="absolute inset-4 rounded-[1.8rem] bg-gradient-to-br from-stone-700 to-zinc-800 -rotate-6 border border-white/[0.04]" />
              <div className="absolute inset-8 rounded-[1.5rem] bg-gradient-to-br from-stone-600 to-zinc-700 border border-white/[0.04] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏛️</div>
                  <p className="text-stone-300 font-medium text-sm">Tradition Meets Tomorrow</p>
                  <p className="text-zinc-500 text-xs mt-1">Since 1920</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CampusTour({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const campusTour = content?.campusTour as Record<string, unknown> | undefined;
  const heading = campusTour?.heading as string ?? "Explore Our Grounds";
  const subtitle = campusTour?.subtitle as string ?? "186 acres of history, nature, and world-class facilities";
  const rooms = (campusTour?.items as Array<{ name: string; desc: string; icon: string; gradient: string }>) ?? [
    { name: "Main Hall", desc: "Grand dining hall and common area", icon: "🏛️", gradient: "from-stone-800 to-zinc-900" },
    { name: "Library", desc: "24,000-volume research library", icon: "📚", gradient: "from-zinc-800 to-stone-900" },
    { name: "Science Wing", desc: "8 state-of-the-art laboratories", icon: "🔬", gradient: "from-stone-800 to-zinc-900" },
    { name: "Chapel", desc: "Historic chapel for gatherings", icon: "⛪", gradient: "from-zinc-800 to-stone-900" },
    { name: "Athletics Center", desc: "Olympic-size pool, courts, fields", icon: "🏊", gradient: "from-stone-800 to-zinc-900" },
    { name: "Performing Arts", desc: "500-seat theater and rehearsal spaces", icon: "🎭", gradient: "from-zinc-800 to-stone-900" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Campus Tour</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Book a Visit &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {rooms.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }}
              className={`group cursor-pointer p-6 rounded-2xl bg-gradient-to-br ${r.gradient} border border-white/[0.04] relative overflow-hidden`}>
              <span className="text-4xl mb-3 block">{r.icon}</span>
              <h3 className="text-base font-semibold text-white">{r.name}</h3>
              <p className="text-xs text-zinc-500 mt-1">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidentialLife({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const residentialLife = content?.residentialLife as Record<string, unknown> | undefined;
  const heading = residentialLife?.heading as string ?? "A Home Away From Home";
  const subtitle = residentialLife?.subtitle as string ?? "Living on campus is an integral part of the Stonebridge experience";
  const features = (residentialLife?.items as Array<{ title: string; desc: string; icon: string }>) ?? [
    { title: "House System", desc: "Students belong to one of eight historic houses, fostering belonging and friendly competition.", icon: "🏠" },
    { title: "Dormitories", desc: "Single and double rooms with live-in faculty mentors in each residence hall.", icon: "🛏️" },
    { title: "Dining Hall", desc: "Family-style meals three times daily with dietary accommodation.", icon: "🍽️" },
    { title: "Weekend Activities", desc: "Hiking, cultural trips, movie nights, and off-campus excursions every weekend.", icon: "🎯" },
    { title: "Wellness Center", desc: "On-site health services, counseling, and a dedicated wellness team.", icon: "💚" },
    { title: "Evening Study", desc: "Supervised study halls Sunday through Thursday in every residence.", icon: "📖" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Residential Life</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationProcess({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const applicationProcess = content?.applicationProcess as Record<string, unknown> | undefined;
  const heading = applicationProcess?.heading as string ?? "Join Our Community";
  const description = applicationProcess?.description as string ?? "Our admissions process is designed to get to know each applicant as an individual. We look for curiosity, character, and potential.";
  const steps = (applicationProcess?.steps as Array<{ step: string; title: string; desc: string }>) ?? [
    { step: "01", title: "Inquiry", desc: "Submit an inquiry form and receive our prospectus package." },
    { step: "02", title: "Campus Visit", desc: "Tour the campus, attend a class, and meet faculty and students." },
    { step: "03", title: "Entrance Exam", desc: "Complete our entrance assessment and submit transcripts." },
    { step: "04", title: "Interview", desc: "A personal interview with the admissions committee." },
    { step: "05", title: "Decision", desc: "Receive your admissions decision within two weeks." },
  ];
  const cta = applicationProcess?.cta as string ?? "Start Application";
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Application Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-6">
              {steps.map((s, i) => (
                <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-start gap-4">
                  <span className="text-lg font-bold text-zinc-600 w-8 shrink-0">{s.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                    <p className="text-xs text-zinc-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all uppercase tracking-wider">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-stone-800 to-zinc-900 border border-white/[0.04] flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">📋</span>
                <p className="text-stone-300 font-semibold">Apply for 2026\u20132027</p>
                <p className="text-zinc-500 text-sm mt-1">Applications accepted year-round</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AlumniSpotlight({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const alumniSpotlight = content?.alumniSpotlight as Record<string, unknown> | undefined;
  const heading = alumniSpotlight?.heading as string ?? "Notable Alumni";
  const subtitle = alumniSpotlight?.subtitle as string ?? "Stonebridge graduates shape the world";
  const alumni = (alumniSpotlight?.items as Array<{ name: string; title: string; era: string; icon: string }>) ?? [
    { name: "Dr. Elena Voss", title: "Physicist, CERN", era: "Class of 2002", icon: "🔬" },
    { name: "Marcus Chen", title: "CEO, NovaTech", era: "Class of 1998", icon: "💼" },
    { name: "Sarah Okonkwo", title: "UN Ambassador", era: "Class of 2005", icon: "🌍" },
    { name: "James Whitfield", title: "Pulitzer Prize Winner", era: "Class of 1995", icon: "📰" },
    { name: "Aiko Tanaka", title: "Concert Pianist", era: "Class of 2010", icon: "🎹" },
    { name: "David Park", title: "Olympic Gold Medalist", era: "Class of 2012", icon: "🥇" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-2 block">Alumni Network</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Alumni Directory &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {alumni.map((a, i) => (
            <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }}
              className="group cursor-pointer p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <span className="text-4xl mb-3 block">{a.icon}</span>
              <h3 className="text-base font-semibold text-white">{a.name}</h3>
              <p className="text-sm text-zinc-400">{a.title}</p>
              <p className="text-xs text-zinc-600 mt-1">{a.era}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BoardingAcademy({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Campus", href: "#" },
            { label: "Residential", href: "#" },
            { label: "Admissions", href: "#" },
            { label: "Alumni", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "The Stonebridge Chronicle",
          subtitle: "Quarterly stories from campus \u2014 admissions news, alumni features, and community updates.",
          placeholder: "Your email",
        },
        footer: {
          description: "A boarding school tradition of excellence since 1920. Home. School. Community.",
          groups: [
            { title: "Academics", links: ["Curriculum", "Faculty", "College Prep", "Library"] },
            { title: "Campus Life", links: ["Residential", "Dining", "Athletics", "Arts"] },
            { title: "Admissions", links: ["Apply Now", "Tuition", "Visit", "FAQ"] },
          ],
          socials: ["Instagram", "Facebook", "LinkedIn", "YouTube"],
          copyright: "© 2026 Stonebridge Academy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CampusTour category={category.slug} variantId={variant.id} />
      <ResidentialLife category={category.slug} variantId={variant.id} />
      <ApplicationProcess category={category.slug} variantId={variant.id} />
      <AlumniSpotlight category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "boarding", BoardingAcademy);
