import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

const ease = [0.25, 0.1, 0.25, 1] as const;

const faqs = [
  { q: "What makes your {name} different?", a: "We focus on quality, personalized service, and genuine care. Every interaction is designed to exceed expectations and build lasting relationships with our clients." },
  { q: "How do I get started?", a: "Simply reach out through our contact form, give us a call, or visit us in person. We will guide you through every step and answer any questions you may have." },
  { q: "What are your hours of operation?", a: "We are open Monday through Friday from 9 AM to 6 PM, and Saturdays from 10 AM to 4 PM. We are closed on Sundays and major holidays." },
  { q: "Do you offer refunds or guarantees?", a: "Customer satisfaction is our top priority. If you are not completely satisfied, please let us know within 7 days and we will make it right." },
  { q: "How can I provide feedback?", a: "We welcome your feedback! You can reach us via email, phone, or our contact form. We read every message and use your input to improve." },
  { q: "Do you offer volume or corporate discounts?", a: "Yes, we offer special pricing for bulk orders and corporate partnerships. Contact our team for a customized quote." },
];

export default function PageFAQ({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  const c = variant.color;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}11, white, ${c}08)` }} />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: c }}>Got Questions?</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mt-4 mb-6">FAQ</h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
          Frequently asked questions about {category.name.toLowerCase()}. Find answers to common inquiries below.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="font-medium text-gray-900 text-sm pr-4">{faq.q.replace("{name}", variant.name)}</span>
                    <svg
                      className={`w-4 h-4 shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h2>
          <p className="text-gray-500 text-sm mb-6">We are happy to help. Reach out to our friendly team.</p>
          <a href="#" className="inline-flex px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg" style={{ background: c }}>
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
