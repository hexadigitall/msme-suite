import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { type ArchetypeProps, linkHref } from "./index";
import TemplateBar from "./TemplateBar";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function SplitArchetype({ children, variant, category, config }: ArchetypeProps) {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };
  const c = variant.color;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white text-gray-900 font-sans">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent h-14"
      >
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-base font-semibold tracking-tight text-gray-900">
            {variant.name}
          </span>
          <div className="flex items-center gap-3">
            {config.nav.cta && (
              <a
                href={`/templates/${slug}/${variantId}/setup`}
                className="hidden md:inline-flex px-4 py-1.5 rounded-full text-xs font-medium text-white transition-all"
                style={{ background: c }}
              >
                {config.nav.cta.label}
              </a>
            )}
            <button onClick={() => setOpen(!open)} className="md:hidden text-gray-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {config.nav.links.map((link) => (
                  <a key={link.label} href={linkHref(link.label, slug, variantId, category.pages)} className="text-gray-600 hover:text-gray-900 py-1 text-sm">
                    {link.label}
                  </a>
                ))}
                {config.nav.cta && (
                  <a href={`/templates/${slug}/${variantId}/setup`} className="text-sm font-medium text-white px-4 py-2 rounded-full text-center" style={{ background: c }}>
                    {config.nav.cta.label}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <main>{children}</main>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{config.newsletter.title}</h2>
            <p className="text-gray-500 text-sm mb-6">{config.newsletter.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={config.newsletter.placeholder || "Your email"}
                className="flex-1 px-5 py-3 rounded-full border border-gray-200 bg-white text-sm focus:outline-none transition-all"
                onFocus={(e) => { e.target.style.borderColor = c; }}
                onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; }}
              />
              <button className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all" style={{ background: c }}>
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-gray-900">{variant.name}</span>
              <p className="text-xs text-gray-500 mt-1">{config.footer.copyright}</p>
            </div>
            <div className="flex gap-4 text-sm text-gray-500">
              {config.footer.socials.map((s) => (
                <a key={s} href={linkHref(s, slug, variantId)} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <TemplateBar variant={variant} category={category} light />
    </div>
  );
}
