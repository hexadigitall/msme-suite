import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Premium Learning Experience";
  const headline = hero?.headline as string ?? "Master Your Craft";
  const description = hero?.description as string ?? "High-touch, high-impact education for professionals who demand the best.";
  const primaryCta = hero?.primaryCta as string ?? "Start Free Trial";
  const secondaryCta = hero?.secondaryCta as string ?? "View Programs";
  const features = hero?.features as string[] ?? ["Verified certificates", "Lifetime access"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/[0.06] to-fuchsia-500/[0.02]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-violet-500/10 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #a78bfa 1px, transparent 0)`, backgroundSize: "32px 32px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/40 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">{lastWord}</span>
            </h1>
            <p className="text-lg text-white/40 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/25 bg-gradient-to-r from-violet-500 to-fuchsia-500">
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/60 bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                {secondaryCta}
              </a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-6 mt-10 text-sm text-white/30">
                {features.map((t: string) => (
                  <span key={t} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-500/30 via-violet-500/10 to-fuchsia-500/20 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-violet-500/40 via-violet-500/20 to-fuchsia-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-12 h-12 text-violet-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold text-sm">Premium Certification</p>
                  <p className="text-white/50 text-xs mt-1">Industry-recognized credentials</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const dashboard = content?.dashboard as Record<string, unknown> | undefined;
  const heading = dashboard?.heading as string ?? "Your Learning Hub";
  const link = dashboard?.link as string ?? "View All Courses →";
  const stats = dashboard?.stats as Array<Record<string, unknown>> ?? [];
  const courses = dashboard?.courses as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-2 block">Dashboard</span>
              <h2 className="text-3xl font-bold text-white">{heading}</h2>
            </div>
            <a href="#" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">{link}</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s, i) => (
              <motion.div key={s.label as string} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <p className="text-xs text-white/40">{s.label as string}</p>
                <p className="text-2xl font-bold text-white mt-1">{s.value as string}</p>
                <p className="text-xs text-white/30 mt-1">{s.change as string}</p>
              </motion.div>
            ))}
          </div>
          <div className="space-y-3">
            {courses.map((c, i) => (
              <motion.div key={c.name as string} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/20 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
                  <span className="text-violet-400 text-xs font-bold">{i + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-white">{c.name as string}</h3>
                    <span className="text-xs text-white/40">{c.lessons as string} lessons</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" style={{ width: `${c.progress as number}%` }} />
                    </div>
                    <span className="text-xs text-white/40">{c.progress as number}%</span>
                  </div>
                  <p className="text-xs text-white/30 mt-1">{c.instructor as string}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProgressTracking({ category, variantId }: { category: string; variantId: string }) {
  const [completed, setCompleted] = useState<number[]>([0]);
  const content = getContent(category, variantId);
  const progressTracking = content?.progressTracking as Record<string, unknown> | undefined;
  const heading = progressTracking?.heading as string ?? "Track Your Journey";
  const subtitle = progressTracking?.subtitle as string ?? "Milestones, progress bars, and achievements to keep you motivated.";
  const milestones = progressTracking?.milestones as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white/[0.02] border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-3 block">Progress</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-white/40 mt-2 text-sm max-w-lg mx-auto">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {milestones.map((m, i) => (
            <motion.button key={m.name as string} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }} whileHover={{ y: -4 }}
              onClick={() => setCompleted(completed.includes(i) ? completed.filter((c) => c !== i) : [...completed, i])}
              className={`p-5 rounded-2xl border text-left transition-all ${completed.includes(i) ? "border-violet-500/30 bg-violet-500/10" : "border-white/[0.06] bg-white/[0.02] hover:border-violet-500/20"}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${completed.includes(i) ? "bg-violet-500/20" : "bg-white/[0.06]"}`}>
                {completed.includes(i) ? (
                  <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="" />
                  </svg>
                )}
              </div>
              <h3 className="text-sm font-semibold text-white">{m.name as string}</h3>
              <p className="text-xs text-white/40 mt-1">{m.desc as string}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificateSystem({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const certificateSystem = content?.certificateSystem as Record<string, unknown> | undefined;
  const heading = certificateSystem?.heading as string ?? "Earn Credentials";
  const subtitle = certificateSystem?.subtitle as string ?? "Industry-recognized certificates to boost your career.";
  const link = certificateSystem?.link as string ?? "My Certificates →";
  const items = certificateSystem?.items as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-2 block">Certificates</span>
            <h2 className="text-3xl font-bold text-white">{heading}</h2>
            <p className="text-white/40 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">{link}</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((c, i) => (
            <motion.div key={c.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-white">{c.name as string}</h3>
              <p className="text-xs text-white/40 mt-1">{c.issuer as string} · {c.date as string}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/40">Progress</span>
                  <span className="text-white/60">{c.progress as number}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" style={{ width: `${c.progress as number}%` }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityFeed({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const communityFeed = content?.communityFeed as Record<string, unknown> | undefined;
  const heading = communityFeed?.heading as string ?? "Member Feed";
  const subtitle = communityFeed?.subtitle as string ?? "Connect, share, and grow with fellow learners.";
  const link = communityFeed?.link as string ?? "View Feed →";
  const posts = communityFeed?.posts as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white/[0.02] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-400 mb-2 block">Community</span>
            <h2 className="text-3xl font-bold text-white">{heading}</h2>
            <p className="text-white/40 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">{link}</a>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-4">
          {posts.map((p, i) => (
            <motion.div key={p.user as string} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-xs font-bold text-white shrink-0">{p.avatar as string}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-white">{p.user as string}</span>
                    <span className="text-xs text-white/30">{p.role as string}</span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{p.text as string}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-white/30">
                    <button className="flex items-center gap-1 hover:text-violet-400 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {p.likes as number}
                    </button>
                    <button className="flex items-center gap-1 hover:text-violet-400 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {p.comments as number}
                    </button>
                    <span className="text-white/20">·</span>
                    <span>2h ago</span>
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

export default function PremiumAcademy({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Dashboard", href: "#" },
            { label: "Courses", href: "#" },
            { label: "Community", href: "#" },
            { label: "Pricing", href: "#" },
          ],
          cta: { label: "Start Free Trial", href: "#" },
        },
        newsletter: {
          title: "Stay Ahead",
          subtitle: "Exclusive insights, course updates, and career resources delivered weekly.",
          placeholder: "Your email",
        },
        footer: {
          description: "High-touch education for ambitious professionals. Master your craft with world-class mentors.",
          groups: [
            { title: "Programs", links: ["Strategy", "Leadership", "Analytics", "Creative"] },
            { title: "Resources", links: ["Blog", "Webinars", "Case Studies", "Help Center"] },
            { title: "Company", links: ["About", "Careers", "Privacy", "Terms"] },
          ],
          socials: ["Twitter", "LinkedIn", "YouTube", "Discord"],
          copyright: "© 2026 Premium Academy. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Dashboard category={category.slug} variantId={variant.id} />
      <ProgressTracking category={category.slug} variantId={variant.id} />
      <CertificateSystem category={category.slug} variantId={variant.id} />
      <CommunityFeed category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("digital-products", "premium", PremiumAcademy);
