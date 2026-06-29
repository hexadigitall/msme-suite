import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "~/components/Reveal";
import { categories } from "~/data/templates";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function TemplatesPage() {
  return (
    <>
      <Head>
        <title>Templates — MSME Suite</title>
        <meta name="description" content="Choose from professionally designed website templates for your business." />
      </Head>

      <div className="min-h-screen bg-[#0a0a0f]">
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-sm font-semibold tracking-tight">
              <span className="text-gradient">MSME</span>
              <span className="text-white/40"> Suite</span>
            </Link>
            <Link
              href="/"
              className="text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </nav>

        <section className="relative pt-32 pb-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/[0.06] via-transparent to-transparent" />

          <div className="relative max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="text-center mb-16">
                <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-4">
                  Templates
                </span>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-[1.1]">
                  Choose your <span className="text-gradient">foundation</span>
                </h1>
                <p className="text-lg text-white/40 max-w-2xl mx-auto">
                  Every template is professionally designed, fully customizable, and optimized for performance.
                  Pick the one that fits your vision.
                </p>
              </div>
            </Reveal>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {categories.map((cat) => (
                <motion.div key={cat.slug} variants={item}>
                  <Link href={`/templates/${cat.slug}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl glass glow-sm group-hover:glow transition-all duration-500">
                      <div className={`aspect-[16/10] relative bg-gradient-to-br ${cat.bgGradient} overflow-hidden`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${cat.bgGradient} opacity-20 rotate-12 group-hover:rotate-45 transition-transform duration-700`} />
                          <div className={`absolute w-16 h-16 rounded-xl bg-gradient-to-br ${cat.bgGradient} opacity-10 -rotate-12 group-hover:rotate-12 transition-transform duration-700 -translate-x-6 translate-y-6`} />
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="glass rounded-xl p-3 backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{cat.icon}</span>
                              <div>
                                <div className="text-sm font-medium text-white">{cat.name}</div>
                                <div className="text-xs text-white/40">{cat.variants.length} variants</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06] group-hover:ring-white/[0.12] transition-all duration-500" />
                      </div>

                      <div className="p-5">
                        <p className="text-sm text-white/40 leading-relaxed line-clamp-2">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
