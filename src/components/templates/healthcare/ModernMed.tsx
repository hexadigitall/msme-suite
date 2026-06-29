import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import BoldArchetype from "~/components/templates/archetypes/Bold";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = (content?.hero as {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    features?: string[];
  }) ?? {
    badge: "Healthcare — reimagined for the digital age",
    headline: "The Future of Healthcare Is Here",
    description: "Connect with providers, access your data, and manage your health — all from one intelligent platform.",
    primaryCta: "Start Telemedicine",
    secondaryCta: "Download App",
    features: ["50K+ Patients", "4.8★ Rating", "99% Uptime"],
  };
  const words = hero.headline.split(" ");
  const h1 = words.slice(0, 2).join(" ") || "The Future";
  const h2 = words.slice(2, 4).join(" ") || "of Healthcare";
  const h3 = words.slice(4).join(" ") || "Is Here";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 via-[#0a0a0f] to-purple-950/20" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-500/[0.04] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-indigo-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              {hero.badge}
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight leading-[0.9]">
              {h1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{h2}</span>
              <br />
              {h3}
            </h1>
            <p className="text-base text-white/40 max-w-md mt-6 mb-8 leading-relaxed">{hero.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-600/30">
                {hero.primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/50 border border-white/10 hover:border-white/20 hover:text-white/70 transition-all">
                {hero.secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {hero.features?.map((t) => (
                <span key={t} className="text-xs text-white/30 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rotate-12 border border-white/[0.06]" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-indigo-800/50 to-purple-800/50 -rotate-6 border border-white/[0.06]" />
              <div className="absolute inset-12 rounded-[1.5rem] bg-gradient-to-br from-indigo-700/50 to-purple-700/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/10 backdrop-blur flex items-center justify-center mb-4 border border-white/10">
                    <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <p className="text-white/60 font-medium text-sm">AI-Powered Platform</p>
                  <p className="text-white/30 text-xs mt-1">Smart. Secure. Seamless.</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-xs font-black text-white">AI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const telemedicineIcons: Record<string, string> = {
  "Video Consultations": "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  "Secure Messaging": "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
  "Prescription Refills": "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  "Lab Results": "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
};

function TelemedicinePortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const telemedicinePortal = (content?.telemedicinePortal as {
    heading: string;
    subtitle: string;
    link: string;
    features: { name: string; desc: string }[];
  }) ?? {
    heading: "Your Health, Anywhere",
    subtitle: "Connect with your care team from anywhere, anytime",
    link: "Launch Portal →",
    features: [
      { name: "Video Consultations", desc: "Face-to-face with your provider from anywhere" },
      { name: "Secure Messaging", desc: "HIPAA-compliant chat with your care team" },
      { name: "Prescription Refills", desc: "Request renewals with one tap" },
      { name: "Lab Results", desc: "View your results as soon as they're ready" },
    ],
  };
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-indigo-400 font-semibold mb-2 block">Telemedicine</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{telemedicinePortal.heading}</h2>
            <p className="text-white/30 text-sm mt-1">{telemedicinePortal.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">{telemedicinePortal.link}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {telemedicinePortal.features.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={telemedicineIcons[f.name] ?? telemedicineIcons["Video Consultations"]} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white mb-1">{f.name}</h3>
              <p className="text-sm text-white/40">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const dashboardColors = [
  "from-indigo-500 to-purple-600",
  "from-purple-500 to-pink-600",
  "from-indigo-400 to-cyan-500",
  "from-purple-400 to-indigo-500",
];

function Dashboard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const dashboard = (content?.dashboard as {
    heading: string;
    subtitle: string;
    stats: { label: string; value: string; change: string }[];
  }) ?? {
    heading: "Your Health at a Glance",
    subtitle: "Real-time insights into your health journey",
    stats: [
      { label: "Appointments", value: "12", change: "+3 this month" },
      { label: "Messages", value: "5", change: "2 unread" },
      { label: "Prescriptions", value: "3", change: "1 refill needed" },
      { label: "Lab Results", value: "2", change: "1 new result" },
    ],
  };
  return (
    <section className="py-24 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-indigo-400 font-semibold mb-2 block">Data Dashboard</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{dashboard.heading}</h2>
          <p className="text-white/30 text-sm mt-1">{dashboard.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {dashboard.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${dashboardColors[i % dashboardColors.length]} flex items-center justify-center mb-3`}>
                <span className="text-xs font-bold text-white">{s.label[0]}</span>
              </div>
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-white/40 mt-1">{s.label}</p>
              <p className="text-[11px] text-indigo-400/70 mt-0.5">{s.change}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppPromo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const appPromo = (content?.appPromo as {
    heading: string;
    description: string;
    features: string[];
    storeLinks: string[];
  }) ?? {
    heading: "Your Health in Your Pocket",
    description: "Book appointments, message your provider, view results, and manage prescriptions — all from our award-winning mobile app.",
    features: ["Instant video consultations", "Push notification reminders", "Secure health record access", "Family account sharing"],
    storeLinks: ["App Store", "Google Play"],
  };
  return (
    <section className="py-24 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.04] via-[#0a0a0f] to-purple-500/[0.02]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-indigo-400 font-semibold mb-2 block">Mobile App</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{appPromo.heading}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{appPromo.description}</p>
            <ul className="space-y-3 mb-8">
              {appPromo.features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/50">
                  <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              {appPromo.storeLinks.map((link) => (
                <a key={link} href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-all">{link}</a>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[9/16] max-w-[280px] mx-auto relative">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-indigo-600/30 to-purple-600/30 border border-white/[0.08]" />
              <div className="absolute inset-2 rounded-[2.3rem] bg-[#0a0a0f] border border-white/[0.06] flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold text-sm">ModernMed App</p>
                  <p className="text-white/30 text-xs mt-1">Download today</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AIChatbot({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const aiChatbot = (content?.aiChatbot as {
    heading: string;
    subtitle: string;
    description: string;
    features: string[];
    cta: string;
  }) ?? {
    heading: "Meet Your Intelligent Health Assistant",
    subtitle: "AI Assistant",
    description: "Our AI-powered chatbot can answer health questions, schedule appointments, check symptoms, and guide you to the right care — 24/7.",
    features: ["Symptom checker with smart triage", "Instant appointment scheduling", "Medication reminders & info", "24/7 availability — no waiting"],
    cta: "Try MedAI Now",
  };
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative order-last lg:order-first">
            <div className="aspect-[4/3] rounded-[2rem] bg-white/[0.02] border border-white/[0.06] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <p className="text-white font-semibold">MedAI Assistant</p>
                <p className="text-white/30 text-sm mt-1">Ask me anything about your health</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-indigo-400 font-semibold mb-2 block">{aiChatbot.subtitle}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{aiChatbot.heading}</h2>
            <p className="text-white/40 leading-relaxed mb-6">{aiChatbot.description}</p>
            <ul className="space-y-3 mb-8">
              {aiChatbot.features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/50">
                  <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30">{aiChatbot.cta}</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function ModernMed({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Telemedicine", href: "#" },
            { label: "Dashboard", href: "#" },
            { label: "App", href: "#" },
            { label: "AI Assistant", href: "#" },
          ],
        },
        newsletter: {
          title: "Stay Ahead of Your Health",
          subtitle: "Get digital health tips, platform updates, and wellness insights delivered weekly.",
          placeholder: "Your email",
        },
        footer: {
          description: "Technology-driven healthcare for a connected world.",
          groups: [
            { title: "Platform", links: ["Telemedicine", "Dashboard", "Mobile App", "AI Assistant"] },
            { title: "Resources", links: ["Help Center", "Privacy Policy", "Terms of Service", "FAQs"] },
            { title: "Connect", links: ["Twitter", "LinkedIn", "Instagram", "YouTube"] },
          ],
          socials: ["Twitter", "LinkedIn", "Instagram", "YouTube"],
          copyright: "© 2026 ModernMed. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <TelemedicinePortal category={category.slug} variantId={variant.id} />
      <Dashboard category={category.slug} variantId={variant.id} />
      <AppPromo category={category.slug} variantId={variant.id} />
      <AIChatbot category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("healthcare", "modern-med", ModernMed);
