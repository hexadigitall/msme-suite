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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-white/95 shadow-sm border-b border-sky-100" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-sky-700" : "text-white"}`}>
          <span className="text-sky-500">Therapy</span>Center
        </span>
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Therapists", "Assessments", "Insurance"].map((l) => (
            <a key={l} href="#" className={`text-sm ${scrolled ? "text-gray-500 hover:text-sky-600" : "text-white/70 hover:text-white"} transition-colors`}>{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 transition-all shadow-lg shadow-sky-600/25">Book an Appointment</a>
          <button onClick={() => setOpen(!open)} className={`md:hidden ${scrolled ? "text-gray-600" : "text-white/70"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white/95 backdrop-blur border-t border-sky-100 overflow-hidden">
            <div className="px-6 py-6 flex flex-col gap-4">
              {["Services", "Therapists", "Assessments", "Insurance"].map((l) => <a key={l} href="#" className="text-gray-600 hover:text-sky-600 py-1 text-sm">{l}</a>)}
              <a href="#" className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 transition-all mt-2">Book an Appointment</a>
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
  const badge = hero?.badge as string ?? "Professional pediatric therapy";
  const headline = hero?.headline as string ?? "Care That";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Connects.";
  const description = hero?.description as string ?? "Comprehensive therapy services for children and families in a calming, supportive environment designed for healing and growth.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule a Visit";
  const secondaryCta = hero?.secondaryCta as string ?? "Meet Our Team";
  const features = hero?.features as string[] ?? ["15+ Years", "2,500+ Children", "Licensed Therapists"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-sky-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-sky-600">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 transition-all shadow-lg shadow-sky-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-sky-200 via-blue-100 to-sky-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-sky-800 font-semibold text-sm">Child-Centered Care</p>
                  <p className="text-sky-600 text-xs mt-1">Every child deserves to thrive</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-sky-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-sky-600">15+</div>
                  <div className="text-[10px] text-sky-400">Years Experience</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TherapyServices({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.therapyServices as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Therapy Services";
  const description = section?.description as string ?? "Comprehensive care tailored to each child's unique needs";
  const items = section?.items as Array<{ name: string; age: string; desc: string; features: string[] }> ?? [
    { name: "Speech-Language Therapy", age: "2\u201318", desc: "Evidence-based intervention for articulation, language, fluency, and social communication.", features: ["Certified SLP", "Play-based", "Augmentative comm", "Family coaching"] },
    { name: "Occupational Therapy", age: "2\u201318", desc: "Sensory integration, fine motor skills, and daily living skills for independence.", features: ["Sensory gym", "Motor planning", "Self-regulation", "School readiness"] },
    { name: "Physical Therapy", age: "2\u201318", desc: "Gross motor development, strength, coordination, and mobility support.", features: ["Gait training", "Balance work", "Strengthening", "Adaptive equipment"] },
    { name: "Behavioral Therapy", age: "3\u201318", desc: "Positive behavior support using ABA principles and social-emotional learning.", features: ["ABA therapy", "Social skills", "Behavior plans", "Parent training"] },
    { name: "Feeding Therapy", age: "2\u201312", desc: "Support for picky eating, oral motor delays, and feeding aversions.", features: ["Sensory feeding", "Oral motor", "Nutrition guidance", "Home program"] },
    { name: "Counseling Services", age: "5\u201318", desc: "Individual and group counseling for anxiety, emotional regulation, and social skills.", features: ["Play therapy", "CBT techniques", "Group sessions", "Family support"] },
  ];
  const gradients = ["from-sky-100 to-blue-50", "from-blue-100 to-sky-50", "from-sky-50 to-blue-100", "from-blue-50 to-sky-100", "from-sky-100 to-blue-100", "from-blue-100 to-sky-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-sky-500 font-semibold mb-2 block">Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">View All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-sky-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-sky-700/30">{s.name.split(" ")[0]}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">{s.age}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

function TherapistProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.therapistProfiles as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Our Team";
  const description = section?.description as string ?? "Licensed professionals dedicated to your child's success";
  const items = section?.items as Array<{ name: string; title: string; credentials: string; desc: string }> ?? [
    { name: "Dr. Amanda Foster", title: "Clinical Director, SLP", credentials: "CCC-SLP, PhD", desc: "Specializes in pediatric speech and language disorders with 18 years of experience." },
    { name: "Ryan Mitchell", title: "Occupational Therapist", credentials: "OTR/L", desc: "Expert in sensory integration and fine motor development for early childhood." },
    { name: "Dr. Lisa Chen", title: "Physical Therapist", credentials: "DPT, Board-Certified", desc: "Pediatric PT specialist focused on gross motor milestones and mobility." },
    { name: "Maria Garcia", title: "Behavioral Therapist", credentials: "BCBA", desc: "Board-certified behavior analyst with expertise in autism support." },
    { name: "Dr. James Wright", title: "Pediatric Counselor", credentials: "PhD, LPC", desc: "Child and adolescent counselor specializing in anxiety and emotional regulation." },
    { name: "Sarah Thompson", title: "Feeding Specialist", credentials: "OTR/L, Feeding Cert", desc: "Certified feeding therapist helping children with oral aversions and picky eating." },
  ];
  const gradients = ["from-sky-500 to-blue-600", "from-blue-500 to-sky-600", "from-sky-400 to-blue-500", "from-blue-400 to-sky-500", "from-sky-500 to-blue-400", "from-blue-500 to-sky-400"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-sky-500 font-semibold mb-2 block">Therapists</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">View All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-sky-100 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-sm font-bold text-white`}>{t.name.split(" ")[1]?.[0] ?? "T"}</div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{t.name}</h3>
                  <span className="text-xs text-sky-600">{t.title}</span>
                </div>
              </div>
              <span className="inline-block text-[11px] font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full mb-2">{t.credentials}</span>
              <p className="text-xs text-gray-500">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AssessmentTools({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.assessmentTools as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Assessment Tools";
  const description = section?.description as string ?? "Comprehensive evaluations to understand your child's needs";
  const items = section?.items as Array<{ name: string; age: string; duration: string; desc: string }> ?? [
    { name: "Speech & Language Eval", age: "2\u201318", duration: "90 min", desc: "Comprehensive assessment of articulation, language comprehension, and expressive communication." },
    { name: "Occupational Therapy Eval", age: "2\u201318", duration: "90 min", desc: "Evaluation of fine motor skills, sensory processing, visual-motor integration, and self-care." },
    { name: "Physical Therapy Eval", age: "2\u201318", duration: "60 min", desc: "Assessment of gross motor skills, strength, balance, coordination, and mobility." },
    { name: "Behavioral Assessment", age: "3\u201318", duration: "120 min", desc: "Functional behavior assessment with direct observation and parent interviews." },
    { name: "Feeding & Swallow Eval", age: "2\u201312", duration: "60 min", desc: "Clinical assessment of oral motor function, feeding behaviors, and swallowing safety." },
    { name: "Developmental Screening", age: "0\u20135", duration: "45 min", desc: "Early identification of developmental delays across all major domains." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-sky-500 font-semibold mb-2 block">Assessments</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-sky-600 hover:text-sky-700 transition-colors">Learn More \u2192</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((a, i) => (
            <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-sky-100 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{a.name}</h3>
                <span className="text-[11px] font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">{a.duration}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] text-gray-400">Ages {a.age}</span>
              </div>
              <p className="text-xs text-gray-500">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InsuranceInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.insuranceInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Insurance & Billing";
  const description = section?.description as string ?? "We accept a wide range of insurance plans and work with families to maximize their coverage. Our billing team handles the paperwork so you can focus on your child's progress.";
  const plans = section?.plans as string[] ?? ["Aetna", "Blue Cross", "Cigna", "United Healthcare", "Medicaid", "Tricare"];
  const features = section?.features as string[] ?? ["Free insurance verification", "Flexible payment plans", "Sliding scale fees available"];
  const cta = section?.cta as string ?? "Verify Benefits";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-sky-500 font-semibold mb-2 block">Insurance</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {plans.map((ins: string) => (
                <span key={ins} className="text-[11px] font-medium text-sky-600 bg-sky-50 px-3 py-1.5 rounded-full border border-sky-100">{ins}</span>
              ))}
            </div>
            <div className="space-y-3">
              {features.map((item: string) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-sky-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 transition-all shadow-lg shadow-sky-600/25">{cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-sky-50 to-blue-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Coverage Check</p>
                <p className="text-gray-400 text-sm mt-1">Most plans cover 80-100%</p>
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
    <section className="py-24 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Stay Informed</h2>
          <p className="text-gray-500 mb-8">Monthly tips for parents, therapy updates, and child development resources.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all" />
            <button className="px-8 py-3.5 rounded-full text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 transition-all shadow-lg shadow-sky-600/25">Subscribe</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-sky-950 text-sky-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="text-lg font-bold text-sky-300">TherapyCenter</span>
            <p className="text-sm text-sky-400/70 mt-3 leading-relaxed max-w-xs">Providing compassionate pediatric therapy services since 2010.</p>
          </div>
          {[
            { title: "Services", links: ["Speech Therapy", "Occupational", "Physical", "Behavioral"] },
            { title: "Families", links: ["Resources", "FAQ", "Blog", "Support"] },
            { title: "Contact", links: ["(555) 789-0123", "care@therapycenter.org", "450 Wellness Way", "Mon\u2013Fri 7am\u20137pm"] },
          ].map((g) => (
            <div key={g.title}>
              <h4 className="text-xs font-semibold tracking-wider uppercase text-sky-400/60 mb-4">{g.title}</h4>
              <ul className="space-y-2.5">{g.links.map((l) => <li key={l}><a href="#" className="text-sm text-sky-300/70 hover:text-sky-200 transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-sky-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-sky-400/50">\u00a9 2026 TherapyCenter. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-sky-400/50">
            {["Facebook", "Instagram", "LinkedIn"].map((s) => <a key={s} href="#" className="hover:text-sky-200 transition-colors">{s}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TemplateBar() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-sky-200 shadow-lg">
        <span className="text-xs text-gray-500">Therapy Center</span>
        <span className="w-px h-4 bg-sky-200" />
        <a href="#" className="text-xs font-medium text-sky-600 hover:text-sky-700 transition-colors">Use This Template</a>
      </div>
    </div>
  );
}

export default function TherapyCenter({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-white text-gray-900 font-sans">
      <Nav /><Hero category={category.slug} variantId={variant.id} /><TherapyServices category={category.slug} variantId={variant.id} /><TherapistProfiles category={category.slug} variantId={variant.id} /><AssessmentTools category={category.slug} variantId={variant.id} /><InsuranceInfo category={category.slug} variantId={variant.id} /><Newsletter /><Footer /><TemplateBar />
    </div>
  );
}

registerTemplate("special-ed", "therapy", TherapyCenter);
