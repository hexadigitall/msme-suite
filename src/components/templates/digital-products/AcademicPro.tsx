import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#475569";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Accredited Program · Est. 2024";
  const headline = hero?.headline as string ?? "Education You Can Trust";
  const description = hero?.description as string ?? "Rigorous, accredited programs designed by leading academics and industry experts.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "View Accreditation";
  const features = hero?.features as string[] ?? ["Accredited", "Transferable credits", "Verified"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-100/60 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-slate-700 bg-slate-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.95] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-slate-600">{lastWord}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 bg-slate-700 hover:bg-slate-600">
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                {secondaryCta}
              </a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-8 mt-10 text-sm text-gray-400">
                {features.map((t: string) => (
                  <span key={t} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-slate-100 via-white to-zinc-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-slate-200 via-slate-50 to-zinc-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-slate-300 via-slate-200 to-zinc-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <p className="text-slate-800 font-medium text-sm">Accredited Diploma</p>
                  <p className="text-slate-600 text-xs mt-1">Recognized worldwide</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Accreditation({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const accreditation = content?.accreditation as Record<string, unknown> | undefined;
  const heading = accreditation?.heading as string ?? "Trusted & Accredited";
  const subtitle = accreditation?.subtitle as string ?? "Our programs meet the highest standards of academic and professional excellence.";
  const items = accreditation?.items as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-3 block">Accreditation</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm max-w-lg mx-auto">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((a, i) => (
            <motion.div key={a.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-slate-100 to-zinc-100 flex items-center justify-center mb-4">
                <span className="text-sm font-bold text-slate-600">{a.logo as string}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{a.name as string}</h3>
              <p className="text-xs text-gray-400 mt-1">{a.desc as string}</p>
              <span className="inline-flex items-center gap-1 mt-3 text-[11px] font-medium text-green-600">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Verified
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Syllabus({ category, variantId }: { category: string; variantId: string }) {
  const [openWeek, setOpenWeek] = useState<number | null>(null);
  const content = getContent(category, variantId);
  const syllabus = content?.syllabus as Record<string, unknown> | undefined;
  const heading = syllabus?.heading as string ?? "Course Structure";
  const subtitle = syllabus?.subtitle as string ?? "A comprehensive 4-week curriculum designed for deep learning.";
  const weeks = syllabus?.weeks as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50" id="syllabus">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-3 block">Syllabus</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="space-y-3">
          {weeks.map((w, i) => (
            <motion.div key={w.title as string} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
              <button onClick={() => setOpenWeek(openWeek === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">{i + 1}</div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{w.title as string}</h3>
                    <p className="text-xs text-gray-400">{w.hours as number} hours of content</p>
                  </div>
                </div>
                <svg className={`w-4 h-4 text-gray-400 transition-transform ${openWeek === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openWeek === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-5 pb-5 space-y-2">
                      {(w.topics as string[]).map((t) => (
                        <div key={t} className="flex items-center gap-3 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          {t}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstructorProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const instructorProfiles = content?.instructorProfiles as Record<string, unknown> | undefined;
  const heading = instructorProfiles?.heading as string ?? "Meet Your Instructors";
  const subtitle = instructorProfiles?.subtitle as string ?? "Learn from world-class academics and industry leaders.";
  const instructors = instructorProfiles?.instructors as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white" id="instructors">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-3 block">Faculty</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((p, i) => {
            const name = p.name as string;
            const initials = name.split(" ").map((n: string) => n[0]).join("");
            return (
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-slate-200 to-zinc-200 flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-slate-700">{initials}</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{name}</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">{p.role as string}</p>
                <p className="text-xs text-gray-400 mt-1">{p.credentials as string}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StudentPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const studentPortal = content?.studentPortal as Record<string, unknown> | undefined;
  const heading = studentPortal?.heading as string ?? "Everything in One Place";
  const subtitle = studentPortal?.subtitle as string ?? "Your academic hub for courses, grades, and resources.";
  const features = studentPortal?.features as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50" id="portal">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-3 block">Student Portal</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={f.title as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white border border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{f.title as string}</h3>
              <p className="text-xs text-gray-400 mt-1">{f.desc as string}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AcademicPro({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Syllabus", href: "#" },
            { label: "Instructors", href: "#" },
            { label: "Accreditation", href: "#" },
            { label: "Portal", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Stay Informed",
          subtitle: "Get academic updates, research news, and program announcements.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Rigorous, accredited education for serious learners. Excellence in every program.",
          groups: [
            { title: "Programs", links: ["Undergraduate", "Graduate", "Certificates", "Executive Ed"] },
            { title: "Resources", links: ["Library", "Academic Calendar", "Student Services", "FAQ"] },
            { title: "About", links: ["Our Story", "Accreditation", "Faculty", "Contact"] },
          ],
          socials: ["LinkedIn", "Twitter", "YouTube", "Facebook"],
          copyright: "© 2026 Academic Pro. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Accreditation category={category.slug} variantId={variant.id} />
      <Syllabus category={category.slug} variantId={variant.id} />
      <InstructorProfiles category={category.slug} variantId={variant.id} />
      <StudentPortal category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("digital-products", "academic", AcademicPro);
