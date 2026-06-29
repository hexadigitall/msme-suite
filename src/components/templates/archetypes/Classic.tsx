import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { type ArchetypeProps, linkHref } from "./index";
import TemplateBar from "./TemplateBar";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function ClassicArchetype({ children, variant, category, config }: ArchetypeProps) {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };
  const c = variant.color;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-gray-900 font-sans">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "backdrop-blur-xl bg-white/95 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span
            className={`text-lg font-bold tracking-tight ${
              scrolled ? "text-gray-900" : "text-gray-900"
            }`}
          >
            {variant.name}
          </span>
          <div className="hidden md:flex items-center gap-6">
            {config.nav.links.map((link) => (
              <a
                key={link.label}
                href={linkHref(link.label, slug, variantId, category.pages)}
                className={`text-sm transition-colors ${
                  scrolled
                    ? "text-gray-500 hover:text-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {link.label}
              </a>
            ))}
            {config.nav.search && (
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            )}
            {config.nav.cart && (
              <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {config.nav.cta && (
              <a
                    href={`/templates/${slug}/${variantId}/setup`}
                    className="text-sm font-medium text-white px-4 py-2 rounded-full text-center"
                    style={{ background: c }}
                  >
                    {config.nav.cta.label}
              </a>
            )}
            <button onClick={() => setOpen(!open)} className="md:hidden">
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                  <a
              href={`/templates/${slug}/${variantId}/setup`}
                    className="text-sm font-medium text-white px-4 py-2 rounded-full text-center"
                    style={{ background: c }}
                  >
                    {config.nav.cta.label}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <main>{children}</main>

      <section className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom right, ${c}11, white, ${c}08)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, ${c}22, transparent 70%)`,
          }}
        />
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            {config.newsletter.icon && (
              <div className="text-4xl mb-4">{config.newsletter.icon}</div>
            )}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {config.newsletter.title}
            </h2>
            <p className="text-gray-500 mb-8">{config.newsletter.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={config.newsletter.placeholder || "Your email"}
                className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 transition-all"
                onFocus={(e) => {
                  e.target.style.borderColor = c;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e5e7eb";
                }}
              />
              <button
                className="px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg"
                style={{ background: c }}
              >
                Subscribe
              </button>
            </div>
            {config.newsletter.disclaimer && (
              <p className="text-xs text-gray-400 mt-4">{config.newsletter.disclaimer}</p>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <span className="text-lg font-bold text-white">{variant.name}</span>
              <p className="text-sm mt-3 leading-relaxed max-w-xs text-gray-500">
                {config.footer.description}
              </p>
            </div>
            {config.footer.groups.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-gray-500 mb-4">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href={linkHref(link, slug, variantId, category.pages)} className="text-sm hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">{config.footer.copyright}</p>
            <div className="flex items-center gap-4">
              {config.footer.socials.map((s) => (
                <a
                  key={s}
                  href={linkHref(s, slug, variantId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <TemplateBar variant={variant} category={category} />
    </div>
  );
}
