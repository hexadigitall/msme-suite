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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-white/95 shadow-sm border-b border-yellow-100" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-yellow-700" : "text-white"}`}>
          <span className="text-yellow-500">Early</span>Steps
        </span>
        <div className="hidden md:flex items-center gap-8">
          {["Screening", "Education", "Milestones", "Referrals"].map((l) => (
            <a key={l} href="#" className={`text-sm ${scrolled ? "text-gray-500 hover:text-yellow-600" : "text-white/70 hover:text-white"} transition-colors`}>{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-600/25">Schedule Screening</a>
          <button onClick={() => setOpen(!open)} className={`md:hidden ${scrolled ? "text-gray-600" : "text-white/70"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white/95 backdrop-blur border-t border-yellow-100 overflow-hidden">
            <div className="px-6 py-6 flex flex-col gap-4">
              {["Screening", "Education", "Milestones", "Referrals"].map((l) => <a key={l} href="#" className="text-gray-600 hover:text-yellow-600 py-1 text-sm">{l}</a>)}
              <a href="#" className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-500 transition-all mt-2">Schedule Screening</a>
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
  const badge = hero?.badge as string ?? "The early years matter most";
  const headline = hero?.headline as string ?? "Early";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Intervention Works.";
  const description = hero?.description as string ?? "Nurturing developmental progress through early identification, family education, and personalized support programs.";
  const primaryCta = hero?.primaryCta as string ?? "Check Milestones";
  const secondaryCta = hero?.secondaryCta as string ?? "Parent Resources";
  const features = hero?.features as string[] ?? ["Ages 0\u20135", "3,000+ Families", "Early Detection"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-orange-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-yellow-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-yellow-600">{headlineSuffix}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-yellow-700 bg-yellow-50 hover:bg-yellow-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-yellow-100 via-orange-50 to-yellow-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-yellow-200 via-orange-100 to-yellow-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-yellow-800 font-semibold text-sm">Playful Learning</p>
                  <p className="text-yellow-600 text-xs mt-1">Growing through discovery</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-yellow-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-600">90%</div>
                  <div className="text-[10px] text-yellow-400">Positive Outcomes</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ScreeningInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.screeningInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Developmental Screening";
  const description = section?.description as string ?? "Early detection is the first step to early intervention";
  const items = section?.items as Array<{ name: string; age: string; desc: string; duration: string }> ?? [
    { name: "Ages & Stages Questionnaire", age: "2\u201360 months", desc: "Parent-completed developmental screening covering communication, gross motor, fine motor, problem-solving, and social skills.", duration: "15 min" },
    { name: "M-CHAT Autism Screening", age: "16\u201330 months", desc: "Modified Checklist for Autism in Toddlers \u2014 a validated screening tool for early autism detection.", duration: "10 min" },
    { name: "Developmental Assessment", age: "0\u20135 years", desc: "Comprehensive evaluation by a licensed professional assessing all developmental domains.", duration: "60 min" },
    { name: "Language & Communication Screen", age: "12\u201360 months", desc: "Early identification of speech and language delays with follow-up recommendations.", duration: "20 min" },
    { name: "Social-Emotional Check", age: "6\u201360 months", desc: "Assessment of social-emotional development, behavior, and parent-child interactions.", duration: "25 min" },
    { name: "Hearing & Vision Screening", age: "0\u20135 years", desc: "Age-appropriate hearing and vision checks to rule out sensory impairments.", duration: "20 min" },
  ];
  const gradients = ["from-yellow-100 to-orange-50", "from-orange-100 to-yellow-50", "from-yellow-50 to-orange-100", "from-orange-50 to-yellow-100", "from-yellow-100 to-orange-100", "from-orange-100 to-yellow-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-yellow-500 font-semibold mb-2 block">Screening</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-yellow-600 hover:text-yellow-700 transition-colors">Learn More \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-yellow-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-yellow-700/30">{s.duration}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">{s.age}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-xs text-gray-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParentEducation({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.parentEducation as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Empowering Parents";
  const description = section?.description as string ?? "Knowledge and tools to support your child's development";
  const items = section?.items as Array<{ title: string; desc: string; type: string }> ?? [
    { title: "Developmental Milestones Guide", desc: "What to expect at every age from birth to five years", type: "Guide" },
    { title: "Play-Based Learning Activities", desc: "Fun activities that support development across all domains", type: "Activity Kit" },
    { title: "Parenting Workshops", desc: "Free monthly workshops on early childhood development topics", type: "Workshops" },
    { title: "Nutrition & Development", desc: "How nutrition impacts early brain development and growth", type: "Guide" },
    { title: "Tantrums & Emotions Guide", desc: "Understanding and supporting your child's emotional development", type: "Workbook" },
    { title: "Sleep & Routine Builder", desc: "Establishing healthy sleep habits and daily routines for toddlers", type: "Template" },
  ];
  const gradients = ["from-yellow-100 to-orange-50", "from-orange-100 to-yellow-50", "from-yellow-50 to-orange-100", "from-orange-50 to-yellow-100", "from-yellow-100 to-orange-100", "from-orange-100 to-yellow-100"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-yellow-500 font-semibold mb-2 block">Parent Education</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-yellow-600 hover:text-yellow-700 transition-colors">Browse All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-yellow-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-yellow-700/30">{r.type}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">{r.type}</span>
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

function MilestoneChart({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.milestoneChart as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Developmental Milestones";
  const description = section?.description as string ?? "Track your child's progress from birth to age five";
  const items = section?.items as Array<{ age: string; items: string[] }> ?? [
    { age: "2 Months", items: ["Smiles at people", "Coos and makes sounds", "Follows faces with eyes", "Holds head up briefly"] },
    { age: "6 Months", items: ["Sits with support", "Babbles consonants", "Reaches for toys", "Recognizes familiar faces"] },
    { age: "12 Months", items: ["Crawls or scoots", "Says 'mama'/'dada'", "Points at things", "Stands holding furniture"] },
    { age: "18 Months", items: ["Walks independently", "Says 5\u201310 words", "Follows simple commands", "Plays pretend"] },
    { age: "2 Years", items: ["Runs and jumps", "Says 50+ words", "Uses two-word phrases", "Shows defiance"] },
    { age: "3 Years", items: ["Pedals a tricycle", "Says 200+ words", "Uses three-word sentences", "Plays with others"] },
    { age: "4 Years", items: ["Hops on one foot", "Tells stories", "Counts to 10", "Knows colors"] },
    { age: "5 Years", items: ["Skips and climbs", "Uses full sentences", "Writes name", "Follows rules"] },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-yellow-500 font-semibold mb-2 block">Milestones</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((m, i) => (
            <motion.div key={m.age} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-yellow-100 transition-colors">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-100 text-yellow-700 text-sm font-bold mb-3 mx-auto">{m.age.split(" ")[0]}</div>
              <h3 className="text-sm font-semibold text-gray-900 text-center mb-3">{m.age}</h3>
              <ul className="space-y-2">
                {m.items.map((item: string) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-gray-500">
                    <svg className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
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

function ReferralNetwork({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.referralNetwork as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Connected Care Network";
  const description = section?.description as string ?? "We connect families to trusted providers and services";
  const items = section?.items as Array<{ name: string; desc: string; response: string }> ?? [
    { name: "Pediatric Partners Network", desc: "Direct referrals to trusted pediatricians and family medicine providers.", response: "24 hours" },
    { name: "Early Childhood Education", desc: "Connect with preschools and early learning centers that specialize in inclusion.", response: "48 hours" },
    { name: "Specialized Therapy Providers", desc: "Referrals to speech, occupational, and physical therapists in your area.", response: "24 hours" },
    { name: "Family Support Services", desc: "Link to social services, support groups, and community resources.", response: "24 hours" },
    { name: "Mental Health Resources", desc: "Connections to child psychologists, counselors, and parent support.", response: "48 hours" },
    { name: "Financial Assistance Programs", desc: "Information on grants, insurance, and funding for early intervention.", response: "72 hours" },
  ];
  const gradients = ["from-yellow-100 to-orange-50", "from-orange-100 to-yellow-50", "from-yellow-50 to-orange-100", "from-orange-50 to-yellow-100", "from-yellow-100 to-orange-100", "from-orange-100 to-yellow-100"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-yellow-500 font-semibold mb-2 block">Referral Network</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-yellow-600 hover:text-yellow-700 transition-colors">Request Referral \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-yellow-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-2xl font-bold text-yellow-700/30">{r.response}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-medium text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">{r.response}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{r.name}</h3>
              <p className="text-xs text-gray-500">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-24 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Parenting Insights</h2>
          <p className="text-gray-500 mb-8">Weekly developmental tips, milestone guides, and early intervention news for parents of young children.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 transition-all" />
            <button className="px-8 py-3.5 rounded-full text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-600/25">Subscribe</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-yellow-950 text-yellow-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="text-lg font-bold text-yellow-300">EarlySteps</span>
            <p className="text-sm text-yellow-400/70 mt-3 leading-relaxed max-w-xs">Giving every child the best possible start through early intervention.</p>
          </div>
          {[
            { title: "Services", links: ["Screening", "Education", "Milestones", "Referrals"] },
            { title: "Families", links: ["Resources", "Workshops", "Blog", "FAQ"] },
            { title: "Contact", links: ["(555) 567-8901", "hello@earlysteps.org", "75 Children's Way", "Mon\u2013Fri 8am\u20135pm"] },
          ].map((g) => (
            <div key={g.title}>
              <h4 className="text-xs font-semibold tracking-wider uppercase text-yellow-400/60 mb-4">{g.title}</h4>
              <ul className="space-y-2.5">{g.links.map((l) => <li key={l}><a href="#" className="text-sm text-yellow-300/70 hover:text-yellow-200 transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-yellow-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-yellow-400/50">\u00a9 2026 EarlySteps. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-yellow-400/50">
            {["Facebook", "Instagram", "Pinterest"].map((s) => <a key={s} href="#" className="hover:text-yellow-200 transition-colors">{s}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TemplateBar() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-yellow-200 shadow-lg">
        <span className="text-xs text-gray-500">Early Intervention</span>
        <span className="w-px h-4 bg-yellow-200" />
        <a href="#" className="text-xs font-medium text-yellow-600 hover:text-yellow-700 transition-colors">Use This Template</a>
      </div>
    </div>
  );
}

export default function EarlyIntervention({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-white text-gray-900 font-sans">
      <Nav /><Hero category={category.slug} variantId={variant.id} /><ScreeningInfo category={category.slug} variantId={variant.id} /><ParentEducation category={category.slug} variantId={variant.id} /><MilestoneChart category={category.slug} variantId={variant.id} /><ReferralNetwork category={category.slug} variantId={variant.id} /><Newsletter /><Footer /><TemplateBar />
    </div>
  );
}

registerTemplate("special-ed", "early-intervention", EarlyIntervention);
