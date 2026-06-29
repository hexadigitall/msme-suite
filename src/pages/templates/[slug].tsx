import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { categoryBySlug } from "~/data/templates";
import VariantCard from "~/components/templates/VariantCard";

export default function CategoryPage() {
  const router = useRouter();
  const { slug } = router.query as { slug: string };
  const category = categoryBySlug(slug);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Category not found</h1>
          <a href="/templates" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Browse all categories
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{category.name} Templates — MSME Suite</title>
        <meta name="description" content={category.description} />
      </Head>

      <div className="min-h-screen bg-[#0a0a0f]">
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/templates"
                className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Templates
              </Link>
              <span className="text-white/[0.06]">/</span>
              <span className="text-sm text-white/80">{category.name}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/30">
              <span className="text-lg">{category.icon}</span>
              <span>{category.variants.length} variants</span>
            </div>
          </div>
        </nav>

        <section className="relative pt-24 pb-32">
          <div className={`absolute inset-0 bg-gradient-to-b ${category.bgGradient}`} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />

          <div className="relative max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-5xl mb-4 block">{category.icon}</span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
                {category.name}
              </h1>
              <p className="text-lg text-white/40 max-w-xl mx-auto">
                {category.description}
              </p>
              <p className="text-sm text-white/20 mt-3">
                {category.variants.length} template variants · {category.pageCount} pages each
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.variants.map((variant, i) => (
                <VariantCard key={variant.id} category={category} variant={variant} index={i} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
