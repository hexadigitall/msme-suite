import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const accent = "#475569";
const accentBg = "rgba(71, 85, 105, 0.15)";

const enterpriseIcons = [
  "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Enterprise Supply Solutions";
  const headline = hero?.headline as string ?? "Partners in Supply Chain";
  const description = hero?.description as string ?? "Corporate-grade supply chain management with contract pricing, bulk ordering, and a dedicated account portal.";
  const primaryCta = hero?.primaryCta as string ?? "Request Access";
  const secondaryCta = hero?.secondaryCta as string ?? "Client Login";
  const tags = hero?.tags as string[] ?? ["500+ Corporate Clients", "99.9% Uptime", "24/7 Support"];
  const words = headline.split(" ");
  const firstLine = words[0] ?? "Partners";
  const gradientLine = words.length > 2 ? words.slice(1, -1).join(" ") : "in Supply";
  const lastLine = words[words.length - 1] ?? "Chain";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/50 via-[#0a0a0f] to-zinc-950/30" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-slate-500/[0.04] blur-[100px]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #475569 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-zinc-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-zinc-500" />
              {badge}
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight leading-[0.9]">
              {firstLine}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-zinc-400">{gradientLine}</span>
              <br />
              {lastLine}
            </h1>
            <p className="text-base text-white/40 max-w-md mt-6 mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-slate-600 to-zinc-700 hover:from-slate-500 hover:to-zinc-600 transition-all shadow-lg shadow-slate-600/30">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white/50 border border-white/10 hover:border-white/20 hover:text-white/70 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {tags.map((t: string) => (
                <span key={t} className="text-xs text-white/30 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-slate-900/50 to-zinc-900/50 rotate-12 border border-white/[0.06]" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-slate-800/50 to-zinc-800/50 -rotate-6 border border-white/[0.06]" />
              <div className="absolute inset-12 rounded-[1.5rem] bg-gradient-to-br from-slate-700/50 to-zinc-700/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/10 backdrop-blur flex items-center justify-center mb-4 border border-white/10">
                    <svg className="w-10 h-10 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <p className="text-white/60 font-medium text-sm">Enterprise Portal</p>
                  <p className="text-white/30 text-xs mt-1">Secure. Reliable. Scalable.</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-slate-600 to-zinc-700 flex items-center justify-center shadow-lg">
                <span className="text-xs font-black text-white">B2B</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CorporateAccounts({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.corporateAccounts as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Corporate Accounts";
  const title = section?.title as string ?? "Built for Enterprise";
  const description = section?.description as string ?? "Everything your procurement team needs";
  const learnMoreText = section?.learnMoreText as string ?? "Learn More →";
  const items = section?.items as Array<{ name: string; desc: string }> ?? [
    { name: "Dedicated Account Manager", desc: "Your single point of contact for everything" },
    { name: "Custom Catalog", desc: "Curated products at your negotiated prices" },
    { name: "Automated Reordering", desc: "Smart inventory triggers and auto-fulfillment" },
    { name: "Real-time Analytics", desc: "Dashboard with spend, usage, and forecasts" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-zinc-400 font-semibold mb-2 block">{badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
            <p className="text-white/30 text-sm mt-1">{description}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">{learnMoreText}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-zinc-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-zinc-500/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={enterpriseIcons[i % enterpriseIcons.length]} />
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

function ContractPricing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.contractPricing as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Contract Pricing";
  const title = section?.title as string ?? "Tiered Contract Plans";
  const description = section?.description as string ?? "Commitment-based pricing that rewards scale";
  const cta = section?.cta as string ?? "Get Started";
  const tiers = section?.tiers as Array<{ tier: string; commitment: string; discount: string; support: string; badge: string }> ?? [
    { tier: "Starter", commitment: "Annual contract under $50K", discount: "Up to 5%", support: "Email support", badge: "" },
    { tier: "Business", commitment: "Annual contract $50K–$250K", discount: "Up to 12%", support: "Priority email & phone", badge: "Popular" },
    { tier: "Enterprise", commitment: "Annual contract $250K+", discount: "Custom pricing", support: "Dedicated account manager", badge: "Best Value" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f] border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-400 font-semibold mb-2 block">{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="text-white/30 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((t, i) => (
            <motion.div key={t.tier} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] relative">
              {t.badge && <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-semibold text-white bg-gradient-to-r from-slate-600 to-zinc-700">{t.badge}</span>}
              <h3 className="text-xl font-bold text-white mb-1">{t.tier}</h3>
              <p className="text-sm text-white/40 mb-6">{t.commitment}</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                  <span className="text-sm text-white/50">Discount</span>
                  <span className="text-sm font-semibold text-white">{t.discount}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                  <span className="text-sm text-white/50">Support</span>
                  <span className="text-sm text-white/70">{t.support}</span>
                </div>
              </div>
              <a href="#" className="mt-6 inline-flex items-center justify-center w-full py-2.5 rounded-full text-sm font-medium text-white bg-white/10 hover:bg-white/15 transition-all">{cta}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BulkOrdering({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bulkOrdering as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Bulk Ordering";
  const title = section?.title as string ?? "Streamlined Bulk Ordering";
  const description = section?.description as string ?? "From purchase order to delivery in four simple steps";
  const steps = section?.steps as Array<{ step: string; title: string; desc: string }> ?? [
    { step: "01", title: "Submit PO", desc: "Upload your purchase order or use our smart ordering system" },
    { step: "02", title: "Smart Approval", desc: "Automated approval routing based on your budget rules" },
    { step: "03", title: "Fulfillment", desc: "Warehouse picks, packs, and ships within 24 hours" },
    { step: "04", title: "Track & Receive", desc: "Real-time tracking, delivery confirmation, and receipts" },
  ];
  return (
    <section className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-400 font-semibold mb-2 block">{badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="text-white/30 text-sm mt-1">{description}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-3xl font-bold text-zinc-500/50">{s.step}</span>
              <h3 className="text-base font-semibold text-white mt-2 mb-1">{s.title}</h3>
              <p className="text-sm text-white/40">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccountPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.accountPortal as Record<string, unknown> | undefined;
  const badge = section?.badge as string ?? "Account Portal";
  const title = section?.title as string ?? "Your Dedicated Portal";
  const description = section?.description as string ?? "Manage everything in one place — view contract pricing, track orders, download invoices, and communicate with your account manager.";
  const cta = section?.cta as string ?? "Request Portal Access";
  const features = section?.features as string[] ?? ["Real-time inventory visibility", "Order history & reordering", "Invoice management & payment", "Multi-user account access"];
  return (
    <section className="py-24 bg-[#0a0a0f] border-y border-white/[0.04] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-500/[0.04] via-[#0a0a0f] to-zinc-500/[0.02]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-zinc-400 font-semibold mb-2 block">{badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{description}</p>
            <ul className="space-y-3 mb-8">
              {features.map((item: string) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/50">
                  <svg className="w-4 h-4 text-zinc-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-all">{cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-white/[0.02] border border-white/[0.06] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-zinc-500/10 border border-zinc-500/20 flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="text-white font-semibold">Secure Portal</p>
                <p className="text-white/30 text-sm mt-1">Single sign-on with 2FA</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function B2BSupply({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Corporate", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Ordering", href: "#" },
            { label: "Portal", href: "#" },
          ],
        },
        newsletter: {
          title: "Supply Chain Insights",
          subtitle: "Industry reports, supply chain tips, and company updates delivered monthly.",
          placeholder: "Your business email",
        },
        footer: {
          description: "Enterprise-grade supply chain solutions for corporate clients worldwide.",
          groups: [
            { title: "Solutions", links: ["Corporate Accounts", "Contract Pricing", "Bulk Ordering", "Account Portal", "API Integration"] },
            { title: "Resources", links: ["Help Center", "Documentation", "Privacy Policy", "Terms of Service", "FAQs"] },
            { title: "Connect", links: ["LinkedIn", "Twitter", "YouTube", "Partner Program", "Contact Sales"] },
          ],
          socials: ["LinkedIn", "Twitter", "YouTube"],
          copyright: "\u00A9 2026 B2BSupply. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CorporateAccounts category={category.slug} variantId={variant.id} />
      <ContractPricing category={category.slug} variantId={variant.id} />
      <BulkOrdering category={category.slug} variantId={variant.id} />
      <AccountPortal category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("wholesale", "b2b-supply", B2BSupply);
