import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.03] to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/[0.06] via-transparent to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-4">
            Get Started
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
            Ready to build your{" "}
            <span className="text-gradient">dream website?</span>
          </h2>
          <p className="text-lg text-white/40 max-w-xl mx-auto mb-10">
            Join thousands of small business owners who trust MSME Suite. Your stunning website is just a few clicks away.
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#"
            className="group relative px-10 py-4 text-base font-medium text-white rounded-full overflow-hidden transition-all duration-300"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-cyan-500 group-hover:scale-105 transition-transform duration-300" />
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-indigo-400 to-cyan-400" />
            <span className="relative flex items-center gap-2">
              Start for Free
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a href="#" className="px-10 py-4 text-base font-medium text-white/60 glass glass-hover rounded-full">
            Talk to Sales
          </a>
        </motion.div>
      </div>
    </section>
  );
}
