import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { type ArchetypeProps, linkHref } from "./index";
import TemplateBar from "./TemplateBar";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function BoldArchetype({ children, variant, category, config }: ArchetypeProps) {
  const router = useRouter();
  const { slug, variant: variantId } = router.query as { slug: string; variant: string };
  const c = variant.color;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => {
      const nav = document.getElementById("bold-nav");
      if (nav && window.scrollY > 100) {
        nav.classList.add("bg-[#0a0a0f]/80", "backdrop-blur-xl");
        nav.classList.remove("bg-transparent");
      } else if (nav) {
        nav.classList.remove("bg-[#0a0a0f]/80", "backdrop-blur-xl");
        nav.classList.add("bg-transparent");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-[#0a0a0f] text-white font-sans">
      <motion.nav
        id="bold-nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-500 h-20"
      >
        <div className="px-8 h-20 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-white">
            {variant.name}
          </span>
          <div className="hidden md:flex items-center gap-8">
            {config.nav.links.map((link) => (
              <a
                key={link.label}
                href={linkHref(link.label, slug, variantId, category.pages)}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {config.nav.cta && (
              <a
                href={`/templates/${slug}/${variantId}/setup`}
                className="hidden md:inline-flex px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg"
                style={{ background: c }}
              >
                {config.nav.cta.label}
              </a>
            )}
            <button onClick={() => setOpen(!open)} className="md:hidden text-white/50 hover:text-white">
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
              className="md:hidden bg-[#0a0a0f] border-t border-white/5 overflow-hidden"
            >
              <div className="px-8 py-6 flex flex-col gap-4">
                {config.nav.links.map((link) => (
                  <a key={link.label} href={linkHref(link.label, slug, variantId, category.pages)} className="text-white/60 hover:text-white py-1 text-sm">
                    {link.label}
                  </a>
                ))}
                {config.nav.cta && (
                  <a
                    href={`/templates/${slug}/${variantId}/setup`}
                    className="text-sm font-medium text-white px-4 py-2.5 rounded-full text-center"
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

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}22, transparent, ${c}11)` }} />
        <div className="relative max-w-xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {config.newsletter.title}
            </h2>
            <p className="text-white/50 mb-10 text-lg">{config.newsletter.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={config.newsletter.placeholder || "Your email"}
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
              />
              <button
                className="px-8 py-4 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg"
                style={{ background: c }}
              >
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#0a0a0f] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <span className="text-lg font-bold text-white">{variant.name}</span>
              <p className="text-sm mt-3 leading-relaxed max-w-xs text-gray-500">
                {config.footer.description}
              </p>
            </div>
            {config.footer.groups.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-gray-600 mb-4">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link}><a href={linkHref(link, slug, variantId, category.pages)} className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">{config.footer.copyright}</p>
            <div className="flex gap-4 text-sm text-gray-600">
              {config.footer.socials.map((s) => (
                <a key={s} href={linkHref(s, slug, variantId)} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <TemplateBar variant={variant} category={category} />
    </div>
  );
}
