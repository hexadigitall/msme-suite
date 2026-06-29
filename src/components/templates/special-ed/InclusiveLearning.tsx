import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-white/95 shadow-sm border-b border-green-100" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-green-700" : "text-white"}`}>
          <span className="text-green-500">Inclusive</span>Learn
        </span>
        <div className="hidden md:flex items-center gap-8">
          {["Programs", "Stories", "Resources", "Referral"].map((l) => (
            <a key={l} href="#" className={`text-sm ${scrolled ? "text-gray-500 hover:text-green-600" : "text-white/70 hover:text-white"} transition-colors`}>{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all shadow-lg shadow-green-600/25">Get Started</a>
          <button onClick={() => setOpen(!open)} className={`md:hidden ${scrolled ? "text-gray-600" : "text-white/70"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white/95 backdrop-blur border-t border-green-100 overflow-hidden">
            <div className="px-6 py-6 flex flex-col gap-4">
              {["Programs", "Stories", "Resources", "Referral"].map((l) => <a key={l} href="#" className="text-gray-600 hover:text-green-600 py-1 text-sm">{l}</a>)}
              <a href="#" className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all mt-2">Get Started</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Every child can learn";
  const headline = hero?.headline as string ?? "Inclusive Learning";
  const headlineSuffix = hero?.headlineSuffix as string ?? "for Every Child.";
  const description = hero?.description as string ?? "Evidence-based special education programs designed to meet each child where they are and help them thrive.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "Family Resources";
  const features = hero?.features as string[] ?? ["1,200+ Families", "98% Retention", "Licensed Providers"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-green-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-green-600">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all shadow-lg shadow-green-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-green-100 via-emerald-50 to-green-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-green-200 via-emerald-100 to-green-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-green-800 font-semibold text-sm">Compassionate Care</p>
                  <p className="text-green-600 text-xs mt-1">Individualized support plans</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-green-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">98%</div>
                  <div className="text-[10px] text-green-400">Retention Rate</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProgramOverview({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.programs as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Comprehensive Support";
  const description = section?.description as string ?? "Evidence-based programs for every stage of development";
  const items = section?.items as Array<{ name: string; age: string; desc: string; features: string[] }> ?? [
    { name: "Individualized Education Plan", age: "All Ages", desc: "Custom learning plans tailored to each child's unique needs, strengths, and goals.", features: ["Personalized goals", "Regular assessments", "Family collaboration", "Progress tracking"] },
    { name: "Speech & Language Therapy", age: "3\u201318", desc: "Targeted support for communication, articulation, social language, and literacy skills.", features: ["Certified SLP", "One-on-one sessions", "Augmentative tools", "Home practice kits"] },
    { name: "Behavioral Support", age: "All Ages", desc: "Positive behavioral interventions and strategies to support social-emotional development.", features: ["ABA principles", "Behavior plans", "Social skills groups", "Parent training"] },
    { name: "Occupational Therapy", age: "3\u201318", desc: "Fine motor, sensory integration, and daily living skills to promote independence.", features: ["Sensory integration", "Motor planning", "Self-care skills", "School readiness"] },
    { name: "Academic Tutoring", age: "6\u201318", desc: "Structured academic support in reading, writing, and math with specialized strategies.", features: ["Multi-sensory", "Assistive tech", "Homework support", "Test accommodations"] },
    { name: "Transition Planning", age: "14\u201322", desc: "Preparation for post-secondary education, employment, and independent living.", features: ["Career exploration", "Life skills", "Community connections", "Advocacy training"] },
  ];
  const gradients = ["from-green-100 to-emerald-50", "from-emerald-100 to-green-50", "from-green-50 to-emerald-100", "from-emerald-50 to-green-100", "from-green-100 to-emerald-100", "from-emerald-100 to-green-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-green-500 font-semibold mb-2 block">Programs</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-green-600 hover:text-green-700 transition-colors">View All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-green-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-green-700/30">{p.name.split(" ")[0]}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{p.age}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SuccessStories({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.successStories as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Families Share Their Journey";
  const description = section?.description as string ?? "Real stories of growth, progress, and hope";
  const items = section?.items as Array<{ name: string; child: string; quote: string }> ?? [
    { name: "The Martinez Family", child: "Lucas, age 8", quote: "InclusiveLearn gave our son the tools to express himself. His progress in speech therapy has been remarkable." },
    { name: "The Chen Family", child: "Aria, age 12", quote: "The behavioral support program transformed our daughter's confidence. She's thriving in ways we never imagined." },
    { name: "The Williams Family", child: "Jordan, age 16", quote: "Transition planning opened doors we didn't know existed. Jordan now has a clear path to college." },
    { name: "The Patel Family", child: "Sophie, age 6", quote: "Starting early intervention through InclusiveLearn was the best decision we ever made for our daughter." },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-green-500 font-semibold mb-2 block">Success Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-green-100 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-emerald-50 flex items-center justify-center text-lg font-bold text-green-700 flex-shrink-0">{s.name.split(" ")[1]?.[0] ?? "F"}</div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                    <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{s.child}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic leading-relaxed">{"\u201c"}{s.quote}{"\u201d"}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FamilyResources({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.familyResources as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Family Resource Center";
  const description = section?.description as string ?? "Tools, guides, and support for your family's journey";
  const items = section?.items as Array<{ title: string; desc: string; type: string }> ?? [
    { title: "Understanding IEPs", desc: "A comprehensive guide to Individualized Education Programs", type: "Guide" },
    { title: "Parent Advocacy Toolkit", desc: "Resources to help you advocate effectively for your child", type: "Toolkit" },
    { title: "Developmental Milestones", desc: "Track developmental progress from early childhood through adolescence", type: "Chart" },
    { title: "Community Support Groups", desc: "Connect with other families navigating special education", type: "Directory" },
    { title: "Financial Assistance Guide", desc: "Information on grants, scholarships, and funding options", type: "Guide" },
    { title: "Transition to Adulthood", desc: "Planning tools for post-secondary education and independent living", type: "Workbook" },
  ];
  const gradients = ["from-green-100 to-emerald-50", "from-emerald-100 to-green-50", "from-green-50 to-emerald-100", "from-emerald-50 to-green-100", "from-green-100 to-emerald-100", "from-emerald-100 to-green-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-green-500 font-semibold mb-2 block">Resources</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-green-600 hover:text-green-700 transition-colors">Browse All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-green-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-green-700/30">{r.type}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{r.type}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{r.title}</h3>
              <p className="text-xs text-gray-500">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReferralPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.referralPortal as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Refer a Family";
  const description = section?.description as string ?? "Know a family who could benefit from our services? Submit a referral and our team will reach out within 24 hours.";
  const buttonText = section?.buttonText as string ?? "Submit Referral";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-green-500 font-semibold mb-2 block">Referral</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Your name" className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
                <input type="email" placeholder="Your email" className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
              </div>
              <input type="text" placeholder="Family name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
              <input type="text" placeholder="Phone number" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
              <textarea placeholder="Additional information (optional)" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none" />
              <button type="submit" className="w-full px-8 py-3.5 rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all shadow-lg shadow-green-600/25">{buttonText}</button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-green-50 to-emerald-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">We're Here to Help</p>
                <p className="text-gray-400 text-sm mt-1">Response within 24 hours</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Stay Connected</h2>
          <p className="text-gray-500 mb-8">Monthly updates on programs, parenting tips, and community events delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all" />
            <button className="px-8 py-3.5 rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all shadow-lg shadow-green-600/25">Subscribe</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-green-950 text-green-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="text-lg font-bold text-green-300">InclusiveLearn</span>
            <p className="text-sm text-green-400/70 mt-3 leading-relaxed max-w-xs">Every child deserves the opportunity to learn and grow in a way that works for them.</p>
          </div>
          {[
            { title: "Programs", links: ["IEP", "Speech Therapy", "Behavioral", "Occupational"] },
            { title: "Families", links: ["Resources", "Blog", "FAQ", "Support Groups"] },
            { title: "Contact", links: ["(555) 456-7890", "hello@inclusivelearn.org", "200 Hope Street", "Mon\u2013Fri 8am\u20136pm"] },
          ].map((g) => (
            <div key={g.title}>
              <h4 className="text-xs font-semibold tracking-wider uppercase text-green-400/60 mb-4">{g.title}</h4>
              <ul className="space-y-2.5">{g.links.map((l) => <li key={l}><a href="#" className="text-sm text-green-300/70 hover:text-green-200 transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-green-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-green-400/50">\u00a9 2026 InclusiveLearn. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-green-400/50">
            {["Facebook", "Instagram", "YouTube"].map((s) => <a key={s} href="#" className="hover:text-green-200 transition-colors">{s}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TemplateBar() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-green-200 shadow-lg">
        <span className="text-xs text-gray-500">Inclusive Learning</span>
        <span className="w-px h-4 bg-green-200" />
        <a href="#" className="text-xs font-medium text-green-600 hover:text-green-700 transition-colors">Use This Template</a>
      </div>
    </div>
  );
}

export default function InclusiveLearning({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-white text-gray-900 font-sans">
      <Nav /><Hero category={category.slug} variantId={variant.id} /><ProgramOverview category={category.slug} variantId={variant.id} /><SuccessStories category={category.slug} variantId={variant.id} /><FamilyResources category={category.slug} variantId={variant.id} /><ReferralPortal category={category.slug} variantId={variant.id} /><Newsletter /><Footer /><TemplateBar />
    </div>
  );
}

registerTemplate("special-ed", "inclusive", InclusiveLearning);
