import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Skills for the real world";
  const headline = hero?.headline as string ?? "Build Real-World Skills";
  const [h1, ...hRest] = headline.split(" ");
  const h2 = hRest.join(" ");
  const description = hero?.description as string ?? "Industry-aligned programs, hands-on labs, and direct job placement pathways. Your career starts here.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "Virtual Tour";
  const features = (hero?.features as string[]) ?? ["30+ Programs", "92% Placement", "200+ Partners"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-emerald-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="text-emerald-600">{h2}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-emerald-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="text-emerald-800 font-semibold text-sm">Hands-On Training</p>
                  <p className="text-emerald-600 text-xs mt-1">Industry-standard equipment</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-emerald-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-emerald-600">92%</div>
                  <div className="text-[10px] text-emerald-400">Placement Rate</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProgramFinder({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const programFinder = content?.programFinder as Record<string, unknown> | undefined;
  const heading = programFinder?.heading as string ?? "Find Your Program";
  const subtitle = programFinder?.subtitle as string ?? "Search our industry-aligned course catalog";
  const placeholder = programFinder?.placeholder as string ?? "Search programs...";
  const programs = (programFinder?.items as Array<{ name: string; desc: string; duration: string; icon: string }>) ?? [
    { name: "Mechanical Engineering", desc: "CAD, CNC, robotics & advanced manufacturing", duration: "3 years", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
    { name: "Electrical & Electronics", desc: "Power systems, automation & embedded design", duration: "3 years", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
    { name: "Information Technology", desc: "Networking, cybersecurity & cloud computing", duration: "2 years", icon: "M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
    { name: "Civil & Construction", desc: "Surveying, structural design & project mgmt", duration: "3 years", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { name: "Hospitality & Tourism", desc: "Hotel operations, event mgmt & culinary arts", duration: "2 years", icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A2.701 2.701 0 003 15.546M21 15.546v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6M21 15.546l-2.518-1.512M3 15.546l2.518-1.512" },
    { name: "Health Sciences", desc: "Nursing assistance, lab tech & pharmacy support", duration: "2 years", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
  ];
  const [query, setQuery] = useState("");
  const filtered = programs.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.desc.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Programs</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1 mb-6">{subtitle}</p>
          <div className="max-w-md mx-auto">
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} className="w-full px-5 py-3.5 rounded-full border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
          </div>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-emerald-100 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={p.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{p.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{p.duration}</span>
                <a href="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">Learn More &rarr;</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryPartners({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const industryPartners = content?.industryPartners as Record<string, unknown> | undefined;
  const heading = industryPartners?.heading as string ?? "Trusted by Leading Employers";
  const subtitle = industryPartners?.subtitle as string ?? "200+ companies hire our graduates";
  const partners = (industryPartners?.items as string[]) ?? ["TechCorp Industries", "MedTech Solutions", "GreenBuild Engineering", "AutoTech Group", "DataFlow Systems", "Culinary Craft Co."];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Industry Partners</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Become a Partner &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((p, i) => (
            <motion.div key={p} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-5 rounded-xl bg-white border border-gray-100 hover:border-emerald-100 transition-colors flex items-center justify-center">
              <span className="text-sm font-semibold text-gray-400 text-center">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JobPlacement({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const jobPlacement = content?.jobPlacement as Record<string, unknown> | undefined;
  const heading = jobPlacement?.heading as string ?? "Proven Job Placement Record";
  const description = jobPlacement?.description as string ?? "Our career services team works with industry partners to ensure graduates are job-ready from day one.";
  const placementStats = (jobPlacement?.stats as Array<{ label: string; value: number }>) ?? [
    { label: "Overall Placement", value: 92 },
    { label: "Engineering", value: 95 },
    { label: "IT & Computing", value: 90 },
    { label: "Health Sciences", value: 88 },
    { label: "Hospitality", value: 85 },
  ];
  const displayValue = jobPlacement?.displayValue as string ?? "92%";
  const displayLabel = jobPlacement?.displayLabel as string ?? "of graduates employed within 6 months";
  const avgSalary = jobPlacement?.avgSalary as string ?? "$52k";
  const avgSalaryLabel = jobPlacement?.avgSalaryLabel as string ?? "Avg. Starting Salary";
  const partnersCount = jobPlacement?.partnersCount as string ?? "200+";
  const partnersLabel = jobPlacement?.partnersLabel as string ?? "Hiring Partners";
  const colors = ["bg-emerald-500", "bg-teal-500", "bg-emerald-400", "bg-teal-400", "bg-emerald-600"];
  const ease = [0.25, 0.1, 0.25, 1] as const;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Placements</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-8">{description}</p>
            <div className="space-y-4">
              {placementStats.map((s, idx) => (
                  <div key={s.label}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="text-gray-700 font-medium">{s.label}</span>
                      <span className="text-gray-900 font-semibold">{s.value}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease }} className={`h-full rounded-full ${colors[idx] ?? "bg-emerald-500"}`} />
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-emerald-50 to-teal-50 border border-gray-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-5xl font-bold text-emerald-600 mb-2">{displayValue}</div>
                <p className="text-gray-500 text-sm">{displayLabel}</p>
                <div className="mt-6 flex items-center justify-center gap-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{avgSalary}</div>
                    <div className="text-xs text-gray-400">{avgSalaryLabel}</div>
                  </div>
                  <div className="w-px h-10 bg-gray-200" />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{partnersCount}</div>
                    <div className="text-xs text-gray-400">{partnersLabel}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LabFacilities({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const labFacilities = content?.labFacilities as Record<string, unknown> | undefined;
  const heading = labFacilities?.heading as string ?? "Labs & Workshops";
  const subtitle = labFacilities?.subtitle as string ?? "Train on industry-standard equipment";
  const labs = (labFacilities?.items as Array<{ name: string; desc: string; equip: string; gradient: string }>) ?? [
    { name: "Advanced Manufacturing Lab", desc: "CNC machines, 3D printers & robotics workstations", equip: "12 stations", gradient: "from-emerald-100 to-teal-50" },
    { name: "Electronics Workshop", desc: "Oscilloscopes, soldering stations & PCB fabrication", equip: "20 benches", gradient: "from-teal-100 to-emerald-50" },
    { name: "Computer & Networking Lab", desc: "Server racks, network simulators & cybersecurity tools", equip: "40 terminals", gradient: "from-emerald-50 to-teal-100" },
    { name: "Construction Trades Yard", desc: "Welding bays, carpentry shop & materials testing", equip: "15 stations", gradient: "from-teal-50 to-emerald-100" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-emerald-500 font-semibold mb-2 block">Facilities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Book a Tour &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {labs.map((l, i) => (
            <motion.div key={l.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-emerald-100 transition-colors">
              <div className={`aspect-[16/9] rounded-xl bg-gradient-to-br ${l.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-3xl text-emerald-700/30 font-bold">{l.name[0]}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{l.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{l.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{l.equip}</span>
                <a href="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">View Details &rarr;</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PolytechnicVocational({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Programs", href: "#" },
            { label: "Industry", href: "#" },
            { label: "Placements", href: "#" },
            { label: "Labs", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "Stay Career-Ready",
          subtitle: "Get program updates, industry news, and career tips delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Building skilled professionals for the real world since 1998.",
          groups: [
            { title: "Programs", links: ["Engineering", "IT & Computing", "Health Sciences", "Hospitality"] },
            { title: "Resources", links: ["Career Services", "Scholarships", "Campus Life", "FAQs"] },
            { title: "Contact", links: ["(555) 123-4567", "info@polytechnic.edu", "1000 Technical Blvd", "Mon\u2013Fri 8am\u20136pm"] },
          ],
          socials: ["LinkedIn", "YouTube", "Instagram"],
          copyright: "\u00a9 2026 PolyTechnic. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ProgramFinder category={category.slug} variantId={variant.id} />
      <IndustryPartners category={category.slug} variantId={variant.id} />
      <JobPlacement category={category.slug} variantId={variant.id} />
      <LabFacilities category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "polytechnic", PolytechnicVocational);
