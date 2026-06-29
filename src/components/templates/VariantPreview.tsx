import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import TemplateLayout from "./TemplateLayout";

type Props = {
  category: TemplateCategory;
  variant: TemplateVariant;
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
};

function HeroSplit({ variant }: { variant: TemplateVariant }) {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-b ${variant.bgGradient}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-white/40 mb-6">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: variant.color }}
              />
              {variant.style} style
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-4">
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${variant.color}88, white, ${variant.color}44)` }}>
                {variant.name}
              </span>
            </h1>
            <p className="text-xl text-white/40 mb-3">{variant.tagline}</p>
            <p className="text-base text-white/30 max-w-lg leading-relaxed mb-8">
              {variant.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {variant.features.map((f) => (
                <span key={f} className="px-3 py-1.5 text-sm text-white/50 rounded-full glass">
                  {f}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden glass"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${variant.bgGradient}`} />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="grid grid-cols-2 gap-4 w-full">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`aspect-[4/3] rounded-xl glass flex items-center justify-center ${
                      i === 0 ? "col-span-2" : ""
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl opacity-20"
                      style={{
                        background: `linear-gradient(135deg, ${variant.color}, ${variant.color}88)`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroCentered({ variant }: { variant: TemplateVariant }) {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${variant.bgGradient}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full text-center">
        <motion.div variants={fadeUp}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-6"
            style={{ color: variant.color }}
          >
            {variant.style} · Template
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6 max-w-4xl mx-auto">
            {variant.name}
          </h1>
          <p className="text-xl text-white/40 max-w-xl mx-auto mb-3">
            {variant.tagline}
          </p>
          <p className="text-base text-white/30 max-w-lg mx-auto leading-relaxed mb-10">
            {variant.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {variant.features.map((f) => (
              <span key={f} className="px-4 py-2 text-sm text-white/50 rounded-full glass">
                {f}
              </span>
            ))}
          </div>
          <a
            href="#"
            className="group relative inline-flex px-10 py-4 text-base font-medium text-white rounded-full overflow-hidden"
          >
            <span
              className="absolute inset-0 group-hover:scale-105 transition-transform duration-300"
              style={{ background: `linear-gradient(135deg, ${variant.color}, ${variant.color}88)` }}
            />
            <span className="relative flex items-center gap-2">
              Use This Template
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ShowcaseSection({ variant, pageCount }: { variant: TemplateVariant; pageCount: number }) {
  return (
    <section className="relative py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-3 block">
            Template Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Everything in{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${variant.color}, ${variant.color}88)` }}>
              {variant.name}
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Homepage", desc: "Full-page hero with your brand story and primary CTA" },
            { label: "Inner Pages", desc: `${pageCount}+ pre-built pages ready for your content` },
            { label: "Responsive", desc: "Flawless experience on every device, from mobile to desktop" },
            { label: "Customizable", desc: "Change colors, fonts, and layouts with our drag-and-drop builder" },
            { label: "SEO Ready", desc: "Built-in meta tags, structured data, and fast loading" },
            { label: "Analytics", desc: "Track visitors, conversions, and engagement out of the box" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="p-6 rounded-2xl glass glass-hover"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: variant.color + "20" }}
              >
                <div
                  className="w-5 h-5 rounded-md opacity-60"
                  style={{ background: variant.color }}
                />
              </div>
              <h3 className="text-base font-semibold text-white mb-1">{item.label}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StyleShowcase({ variant }: { variant: TemplateVariant }) {
  return (
    <section className="relative py-24">
      <div className={`absolute inset-0 bg-gradient-to-b ${variant.bgGradient}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-white/[0.02] via-transparent to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Design & Style
          </h2>
          <p className="text-base text-white/40 max-w-lg mx-auto">
            A {variant.style.toLowerCase()} aesthetic with carefully crafted typography, spacing, and visual rhythm.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="glass rounded-2xl p-8 md:p-12 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/30 mb-4">Typography</h4>
              <div className="space-y-3">
                <div>
                  <div className="text-3xl font-bold text-white">Aa</div>
                  <div className="text-xs text-white/30 mt-1">Heading</div>
                </div>
                <div>
                  <div className="text-base text-white/70">The quick brown fox jumps over the lazy dog.</div>
                  <div className="text-xs text-white/30 mt-1">Body</div>
                </div>
                <div>
                  <div className={`text-xs font-semibold tracking-[0.2em] uppercase`} style={{ color: variant.color }}>
                    Small Caps
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/30 mb-4">Colors</h4>
              <div className="flex flex-wrap gap-3">
                {[variant.color, "#1e1e2a", "#ffffff", "#0a0a0f", "#8888a0"].map((c, i) => (
                  <div key={i} className="text-center">
                    <div
                      className="w-12 h-12 rounded-xl border border-white/[0.06] mb-1"
                      style={{ backgroundColor: c }}
                    />
                    <div className="text-[10px] text-white/20">{c}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/30 mb-4">UI Elements</h4>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <span className="px-3 py-1 text-xs rounded-full glass">Button</span>
                  <span
                    className="px-3 py-1 text-xs rounded-full text-white"
                    style={{ background: variant.color }}
                  >
                    Button
                  </span>
                </div>
                <div className="flex gap-2">
                  {["Tag 1", "Tag 2", "Tag 3"].map((t) => (
                    <span key={t} className="px-2.5 py-1 text-[11px] rounded-full bg-white/[0.04] border border-white/[0.06] text-white/40">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="glass rounded-lg p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
                  <div>
                    <div className="text-xs text-white/70">Card component</div>
                    <div className="text-[11px] text-white/30">With subtle glass effect</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection({ variant, category }: { variant: TemplateVariant; category: TemplateCategory }) {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div variants={fadeUp}>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-[1.1]">
            Ready to launch with{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${variant.color}, ${variant.color}88)` }}>
              {variant.name}
            </span>
            ?
          </h2>
          <p className="text-base text-white/40 max-w-lg mx-auto mb-10">
            Get this template pre-installed with your MSME Suite subscription. Customize it in minutes, not weeks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="group relative px-10 py-4 text-base font-medium text-white rounded-full overflow-hidden"
            >
              <span
                className="absolute inset-0 group-hover:scale-105 transition-transform duration-300"
                style={{ background: `linear-gradient(135deg, ${variant.color}, ${variant.color}88)` }}
              />
              <span className="relative flex items-center gap-2">
                Start Free
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
            <a href={`/templates/${category.slug}`} className="px-10 py-4 text-base font-medium text-white/60 glass glass-hover rounded-full">
              Back to {category.name}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function VariantPreview({ category, variant }: Props) {
  const centeredStyles = ["Minimal", "Casual", "Classic", "Academic", "Clinical", "Warm", "Natural"];

  return (
    <TemplateLayout title={variant.name} icon={category.icon}>
      <motion.div variants={container} initial="hidden" animate="show">
        {centeredStyles.includes(variant.style) ? (
          <HeroCentered variant={variant} />
        ) : (
          <HeroSplit variant={variant} />
        )}
        <ShowcaseSection variant={variant} pageCount={category.pageCount} />
        <StyleShowcase variant={variant} />
        <CTASection variant={variant} category={category} />
      </motion.div>
    </TemplateLayout>
  );
}
