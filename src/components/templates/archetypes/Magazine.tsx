import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { type ArchetypeProps, linkHref } from "./index";
import TemplateBar from "./TemplateBar";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function MagazineArchetype({ children, variant, category, config }: ArchetypeProps) {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };
  const c = variant.color;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-gray-900 font-sans">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? "backdrop-blur-xl bg-white/95 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="border-b border-gray-100/50">
          <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between text-xs text-gray-400">
            <span>{variant.name} — {config.newsletter.title}</span>
            <div className="flex items-center gap-4">
              {config.nav.search && (
                <button className="hover:text-gray-600 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              )}
              {config.footer.socials.slice(0, 3).map((s) => (
                <a key={s} href={linkHref(s, slug, variantId)} target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors uppercase tracking-widest">{s}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-gray-900">{variant.name}</span>
          <div className="hidden md:flex items-center gap-1">
            {config.nav.links.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(link.label)}
                onMouseLeave={() => setMegaOpen(null)}
              >
                <a
                  href={linkHref(link.label, slug, variantId, category.pages)}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50"
                >
                  {link.label}
                </a>
                {config.nav.megaMenu && megaOpen === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 bg-white rounded-xl shadow-xl border border-gray-100 p-6 min-w-[200px]"
                  >
                    {config.nav.megaMenu
                      .filter((m) => m.title === link.label)
                      .map((m) => (
                        <div key={m.title} className="space-y-2">
                          {m.items.map((item) => (
                            <a key={item} href="#" className="block text-sm text-gray-600 hover:text-gray-900 py-1">{item}</a>
                          ))}
                        </div>
                      ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {config.nav.cta && (
              <a
                href={`/templates/${slug}/${variantId}/setup`}
                className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-medium text-white transition-all"
                style={{ background: c }}
              >
                {config.nav.cta.label}
              </a>
            )}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {config.nav.links.map((link) => (
                  <a key={link.label} href={linkHref(link.label, slug, variantId, category.pages)} className="text-gray-600 hover:text-gray-900 py-1 text-sm">{link.label}</a>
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

      <main className="pt-28">{children}</main>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-lg mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{config.newsletter.title}</h2>
              <p className="text-gray-500 text-sm mb-6">{config.newsletter.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder={config.newsletter.placeholder || "Your email"}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none transition-all"
                  onFocus={(e) => { e.target.style.borderColor = c; }}
                  onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; }}
                />
                <button className="px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all" style={{ background: c }}>
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <span className="text-lg font-bold text-white">{variant.name}</span>
              <p className="text-sm mt-3 leading-relaxed max-w-xs text-gray-500">{config.footer.description}</p>
              <div className="flex gap-3 mt-6">
                {config.footer.socials.map((s) => (
                  <a key={s} href={linkHref(s, slug, variantId)} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest">{s}</a>
                ))}
              </div>
            </div>
            {config.footer.groups.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-gray-600 mb-4">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link}><a href={linkHref(link, slug, variantId, category.pages)} className="text-sm hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-600">{config.footer.copyright}</p>
          </div>
        </div>
      </footer>

      <TemplateBar variant={variant} category={category} />
    </div>
  );
}
