import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#3b82f6";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Launching March 2026";
  const headline = hero?.headline as string ?? "Launch Your Digital Course";
  const description = hero?.description as string ?? "Everything you need to create, market, and sell your online course. No tech skills required.";
  const primaryCta = hero?.primaryCta as string ?? "Get Started Free";
  const secondaryCta = hero?.secondaryCta as string ?? "Watch Demo";
  const features = hero?.features as string[] ?? ["Lifetime access", "30-day refund", "Certificate"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #93c5fd 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-blue-700 bg-blue-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.95] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-blue-500">{lastWord}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg" style={{ background: accent }}>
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
              <div className="flex items-center gap-6 mt-10 text-sm text-gray-400">
                {features.map((t: string) => (
                  <span key={t} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-blue-100 via-white to-indigo-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-200 via-blue-50 to-indigo-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-blue-300 via-blue-200 to-indigo-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <p className="text-blue-800 font-medium text-sm">Start Learning</p>
                  <p className="text-blue-600 text-xs mt-1">Anywhere, anytime</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Curriculum({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const curriculum = content?.curriculum as Record<string, unknown> | undefined;
  const heading = curriculum?.heading as string ?? "What You'll Learn";
  const subtitle = curriculum?.subtitle as string ?? "A structured path from beginner to confident practitioner.";
  const link = curriculum?.link as string ?? "View Full Syllabus →";
  const modules = curriculum?.modules as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white" id="curriculum">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-500 mb-3 block">Curriculum</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm max-w-lg mx-auto">{subtitle}</p>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-4">
          {modules.map((m, i) => (
            <motion.div key={m.title as string} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -2 }}
              className="group flex items-center justify-between p-5 rounded-2xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-sm transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">{i + 1}</div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{m.title as string}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{m.desc as string}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span>{m.lessons as number} lessons</span>
                <span className="w-px h-3 bg-gray-200" />
                <span>{m.duration as string}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8">
          <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">{link}</a>
        </motion.div>
      </div>
    </section>
  );
}

function Pricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const pricing = content?.pricing as Record<string, unknown> | undefined;
  const heading = pricing?.heading as string ?? "Invest in Your Growth";
  const subtitle = pricing?.subtitle as string ?? "Choose the plan that fits your goals.";
  const plans = pricing?.plans as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-500 mb-3 block">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <motion.div key={p.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-8 border ${(p.popular as boolean) ? "border-blue-200 bg-white shadow-lg shadow-blue-500/10" : "border-gray-100 bg-white"} `}>
              {(p.popular as boolean) && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-semibold text-white" style={{ background: accent }}>Most Popular</span>
              )}
              <h3 className="text-lg font-bold text-gray-900">{p.name as string}</h3>
              <div className="mt-3 mb-4">
                <span className="text-4xl font-bold text-gray-900">{p.price as string}</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">{p.desc as string}</p>
              <ul className="space-y-3 mb-8">
                {(p.features as string[]).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${p.popular ? "text-white hover:shadow-lg" : "text-gray-700 bg-gray-100 hover:bg-gray-200"}`}
                style={p.popular ? { background: accent } : {}}>
                {p.popular ? "Get Started" : "Choose Plan"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const testimonials = content?.testimonials as Record<string, unknown> | undefined;
  const heading = testimonials?.heading as string ?? "What Our Students Say";
  const subtitle = testimonials?.subtitle as string ?? "Join thousands of successful graduates.";
  const items = testimonials?.items as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-500 mb-3 block">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {items.map((t, i) => (
            <motion.div key={t.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">&ldquo;{t.text as string}&rdquo;</p>
              <div>
                <p className="text-sm font-semibold text-gray-900">{t.name as string}</p>
                <p className="text-xs text-gray-400">{t.role as string}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ category, variantId }: { category: string; variantId: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const content = getContent(category, variantId);
  const faq = content?.faq as Record<string, unknown> | undefined;
  const heading = faq?.heading as string ?? "Frequently Asked Questions";
  const subtitle = faq?.subtitle as string ?? "Everything you need to know before enrolling.";
  const items = faq?.items as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-500 mb-3 block">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="space-y-3">
          {items.map((faqItem, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04 }}
              className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="text-sm font-medium text-gray-900">{faqItem.q as string}</span>
                <svg className={`w-4 h-4 text-gray-400 transition-transform ${openIdx === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openIdx === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-gray-500 leading-relaxed">{faqItem.a as string}</p>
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

export default function CleanLaunch({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Curriculum", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Testimonials", href: "#" },
            { label: "FAQ", href: "#" },
          ],
          cta: { label: "Enroll Now", href: "#" },
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get early access to new courses, exclusive tips, and special offers.",
          placeholder: "Enter your email",
        },
        footer: {
          description: "Launch your digital course with confidence. Built for creators who want to make an impact.",
          groups: [
            { title: "Course", links: ["Curriculum", "Pricing", "FAQ", "Testimonials"] },
            { title: "Resources", links: ["Blog", "Guides", "Community", "Support"] },
            { title: "Company", links: ["About", "Careers", "Privacy", "Terms"] },
          ],
          socials: ["Twitter", "LinkedIn", "YouTube", "Instagram"],
          copyright: "© 2026 Clean Launch. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Curriculum category={category.slug} variantId={variant.id} />
      <Pricing category={category.slug} variantId={variant.id} />
      <Testimonials category={category.slug} variantId={variant.id} />
      <FAQ category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("digital-products", "clean", CleanLaunch);
