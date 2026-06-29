import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "A world of opportunity";
  const headline = hero?.headline as string ?? "Global Roots. Global Reach.";
  const [h1, ...hRest] = headline.split(". ");
  const h2 = hRest.join(". ");
  const description = hero?.description as string ?? "An internationally accredited education that prepares students to thrive anywhere in the world.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule a Tour";
  const secondaryCta = hero?.secondaryCta as string ?? "Download Prospectus";
  const features = (hero?.features as string[]) ?? ["IB & IGCSE Accredited", "40+ Nationalities", "95% IB Pass Rate"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-cyan-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}.
              <br />
              <span className="text-cyan-600">{h2}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-cyan-700 bg-cyan-50 hover:bg-cyan-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-100 via-blue-50 to-cyan-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-cyan-200 via-blue-100 to-cyan-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-cyan-800 font-semibold text-sm">International Community</p>
                  <p className="text-cyan-600 text-xs mt-1">Students from 40+ countries</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-cyan-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-600">95%</div>
                  <div className="text-[10px] text-cyan-400">IB Pass Rate</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CurriculumOverview({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const curriculumOverview = content?.curriculumOverview as Record<string, unknown> | undefined;
  const heading = curriculumOverview?.heading as string ?? "World-Class Academic Programs";
  const subtitle = curriculumOverview?.subtitle as string ?? "Internationally recognized curricula from early years to diploma";
  const curricula = (curriculumOverview?.items as Array<{ name: string; age: string; desc: string; features: string[] }>) ?? [
    { name: "IB Diploma Programme", age: "Ages 16–19", desc: "Rigorous two-year programme recognized by top universities worldwide. Emphasis on critical thinking, research, and community service.", features: ["6 subject groups", "Theory of Knowledge", "Extended Essay", "Creativity, Activity, Service"] },
    { name: "IGCSE", age: "Ages 14–16", desc: "Internationally benchmarked pre-university curriculum with broad subject choice and flexible pathways.", features: ["70+ subjects", "Core & extended", "Practical assessments", "Global recognition"] },
    { name: "Primary Years (PYP)", age: "Ages 3–11", desc: "Inquiry-based framework that develops young students as active, caring lifelong learners.", features: ["Transdisciplinary themes", "Student-led inquiry", "Portfolio assessment", "Action & reflection"] },
    { name: "Middle Years (MYP)", age: "Ages 11–16", desc: "Holistic framework that bridges primary education and the IB Diploma with real-world connections.", features: ["8 subject groups", "Community project", "Interdisciplinary units", "Approaches to learning"] },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Curriculum</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {curricula.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{c.name}</h3>
                <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full">{c.age}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4">{c.desc}</p>
              <ul className="space-y-2">
                {c.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LanguagePrograms({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const languagePrograms = content?.languagePrograms as Record<string, unknown> | undefined;
  const heading = languagePrograms?.heading as string ?? "Multilingual Education";
  const subtitle = languagePrograms?.subtitle as string ?? "Six languages taught by native speakers";
  const languages = (languagePrograms?.items as Array<{ name: string; level: string; desc: string; flag: string }>) ?? [
    { name: "English", level: "Native", desc: "Academic English across all subjects with EAL support", flag: "EN" },
    { name: "French", level: "Fluency", desc: "Francophone literature, culture & conversation", flag: "FR" },
    { name: "Mandarin Chinese", level: "Proficiency", desc: "HSK-aligned program with cultural immersion", flag: "ZH" },
    { name: "Spanish", level: "Proficiency", desc: "Latin American & European Spanish tracks", flag: "ES" },
    { name: "German", level: "Intermediate", desc: "Goethe-Institut aligned curriculum", flag: "DE" },
    { name: "Arabic", level: "Intermediate", desc: "Modern Standard Arabic & regional dialects", flag: "AR" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Languages</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">Language Policy &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {languages.map((l, i) => (
            <motion.div key={l.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-cyan-100 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-50 flex items-center justify-center text-sm font-bold text-cyan-700">{l.flag}</div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{l.name}</h3>
                  <span className="text-xs text-cyan-600">{l.level}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">{l.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdmissionsProcess({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const admissionsProcess = content?.admissionsProcess as Record<string, unknown> | undefined;
  const heading = admissionsProcess?.heading as string ?? "Your Journey Starts Here";
  const description = admissionsProcess?.description as string ?? "Our rolling admissions process welcomes students throughout the year. We accept applications from all nationalities and backgrounds.";
  const steps = (admissionsProcess?.steps as Array<{ step: string; title: string; desc: string }>) ?? [
    { step: "01", title: "Submit Inquiry", desc: "Fill out our online inquiry form or contact our admissions office directly to express your interest." },
    { step: "02", title: "School Tour", desc: "Visit our campus, meet our faculty, and experience our international learning environment firsthand." },
    { step: "03", title: "Assessment Day", desc: "Students participate in age-appropriate academic and language assessments to determine placement." },
    { step: "04", title: "Offer & Enrollment", desc: "Receive your offer letter, complete enrollment documents, and join the Global Academy community." },
  ];
  const cta = admissionsProcess?.cta as string ?? "Apply Now";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Admissions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            <div className="space-y-6">
              {steps.map((s, i) => (
                <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-cyan-700">{s.step}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{s.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-600/25">{cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-cyan-50 to-blue-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Rolling Admissions</p>
                <p className="text-gray-400 text-sm mt-1">Apply anytime, anywhere</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GlobalAlumni({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const globalAlumni = content?.globalAlumni as Record<string, unknown> | undefined;
  const heading = globalAlumni?.heading as string ?? "Our Global Alumni Network";
  const subtitle = globalAlumni?.subtitle as string ?? "3,000+ alumni across 40+ countries";
  const alumniLocations = (globalAlumni?.items as Array<{ city: string; count: number; x: string; y: string }>) ?? [
    { city: "London", count: 120, x: "20%", y: "25%" },
    { city: "New York", count: 95, x: "12%", y: "22%" },
    { city: "Toronto", count: 68, x: "10%", y: "18%" },
    { city: "Sydney", count: 52, x: "87%", y: "55%" },
    { city: "Singapore", count: 45, x: "82%", y: "38%" },
    { city: "Dubai", count: 38, x: "60%", y: "30%" },
    { city: "Shanghai", count: 42, x: "88%", y: "25%" },
    { city: "Paris", count: 35, x: "48%", y: "20%" },
    { city: "Tokyo", count: 28, x: "92%", y: "22%" },
    { city: "Cape Town", count: 22, x: "55%", y: "62%" },
  ];
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-100/20 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-cyan-500 font-semibold mb-2 block">Alumni</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="relative aspect-[2/1] max-w-3xl mx-auto rounded-2xl bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100 border border-gray-100 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #06b6d4 1px, transparent 0)", backgroundSize: "20px 20px" }} />
          {alumniLocations.map((loc, i) => (
            <motion.div key={loc.city} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: loc.x, top: loc.y }}>
              <div className="relative group cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/40" />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="bg-white shadow-lg border border-gray-100 rounded-lg px-3 py-1.5 text-center whitespace-nowrap">
                    <p className="text-xs font-semibold text-gray-900">{loc.city}</p>
                    <p className="text-[10px] text-cyan-600">{loc.count} alumni</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function InternationalSchool({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Curriculum", href: "#" },
            { label: "Languages", href: "#" },
            { label: "Admissions", href: "#" },
            { label: "Alumni", href: "#" },
          ],
          cta: { label: "Inquire Now", href: "#" },
        },
        newsletter: {
          title: "Stay Connected Globally",
          subtitle: "Receive international education news, campus updates, and admission deadlines.",
          placeholder: "Your email address",
        },
        footer: {
          description: "An internationally accredited IB World School since 2003.",
          groups: [
            { title: "Academics", links: ["IB Diploma", "IGCSE", "Primary Years", "Middle Years"] },
            { title: "Community", links: ["Alumni Network", "Parent Association", "Events", "News"] },
            { title: "Visit", links: ["(555) 345-6789", "admissions@globalacademy.org", "500 International Dr", "Mon\u2013Fri 8am\u20135pm"] },
          ],
          socials: ["Facebook", "LinkedIn", "Instagram"],
          copyright: "\u00a9 2026 GlobalAcademy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CurriculumOverview category={category.slug} variantId={variant.id} />
      <LanguagePrograms category={category.slug} variantId={variant.id} />
      <AdmissionsProcess category={category.slug} variantId={variant.id} />
      <GlobalAlumni category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "international", InternationalSchool);
