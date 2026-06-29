import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Find Your";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Inner Peace";
  const description = hero?.description as string ?? "Luxurious spa treatments designed to restore, rejuvenate, and revitalize your mind and body.";
  const primaryCta = hero?.primaryCta as string ?? "Book a Treatment";
  const secondaryCta = hero?.secondaryCta as string ?? "Explore Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-indigo-300 hover:to-purple-400 transition-all shadow-lg shadow-indigo-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-indigo-600 border border-indigo-200 hover:border-indigo-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-purple-50 to-indigo-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-indigo-200 via-purple-100 to-indigo-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🧖‍♀️</div>
                  <p className="text-indigo-700 font-medium">Luxury Spa</p>
                  <p className="text-indigo-500 text-xs mt-1">relax · restore · rejuvenate</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50", "from-indigo-50 to-purple-100", "from-purple-50 to-indigo-100", "from-indigo-200 to-purple-50", "from-purple-200 to-indigo-50"];

function TreatmentMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.treatmentMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Our Signature Treatments";
  const description = section?.description as string ?? "Curated experiences for your well-being";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Swedish Massage", price: "$90", desc: "Full-body relaxation massage with essential oils." },
    { name: "Deep Tissue", price: "$110", desc: "Targeted muscle release for chronic tension." },
    { name: "Facial Rejuvenation", price: "$95", desc: "Custom facial with serums and microcurrent." },
    { name: "Hot Stone Therapy", price: "$120", desc: "Warm basalt stones placed on key energy points." },
    { name: "Aromatherapy", price: "$85", desc: "Essential oil therapy tailored to your needs." },
    { name: "Body Scrub & Wrap", price: "$105", desc: "Exfoliating scrub followed by a nourishing wrap." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Treatments</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} p-6 border border-gray-100 cursor-pointer`}>
              <div className={`aspect-[3/2] rounded-xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl">{["💆‍♀️", "💪", "✨", "🪨", "🌿", "🧴"][i]!}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{t.name}</h3>
                <span className="text-xs font-medium text-indigo-500">{t.price}</span>
              </div>
              <p className="text-xs text-gray-400">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GiftCards({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.giftCards as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Give the Gift of Relaxation";
  const description = section?.description as string ?? "Spa gift cards are perfect for any occasion. Choose from set amounts or create a custom package.";
  const amounts = section?.amounts as string[] ?? ["$50", "$100", "$150", "$200", "Custom"];
  const cta = section?.cta as string ?? "Purchase Gift Card";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-indigo-100 via-purple-50 to-indigo-100 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-3">🎁</div>
                <p className="text-indigo-700 font-medium">Gift the Gift of Wellness</p>
                <p className="text-indigo-500 text-xs mt-1">digital or physical cards available</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="order-1 lg:order-2">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Gift Cards</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="flex flex-wrap gap-3 mb-6">
              {amounts.map((amount: string) => (
                <span key={amount} className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer">{amount}</span>
              ))}
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-indigo-300 hover:to-purple-400 transition-all shadow-lg shadow-indigo-500/25">
              {cta}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function OnlineBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.onlineBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book Your Escape";
  const description = section?.description as string ?? "Select your treatment, date, and time";
  const fields = section?.fields as Array<{ label: string; placeholder: string }> ?? [
    { label: "Select Treatment", placeholder: "Choose a treatment..." },
    { label: "Choose Date", placeholder: "Pick a date..." },
    { label: "Preferred Time", placeholder: "Select time..." },
  ];
  const cta = section?.cta as string ?? "Check Availability";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Booking</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="max-w-lg mx-auto">
          <div className="space-y-4">
            {fields.map((field, i) => (
              <motion.div key={field.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06, ease }}>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">{field.label}</label>
                <div className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-400 cursor-pointer">{field.placeholder}</div>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.18, ease }}>
              <a href="#" className="block text-center w-full px-6 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-indigo-300 hover:to-purple-400 transition-all shadow-lg shadow-indigo-500/25">{cta}</a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MembershipPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.membershipPlans as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Wellness Membership";
  const description = section?.description as string ?? "Make self-care a habit";
  const items = section?.items as Array<{ name: string; price: string; features: string[] }> ?? [
    { name: "Renew", price: "$79/mo", features: ["1 massage/month", "10% off products", "Free upgrade to 60-min"] },
    { name: "Revive", price: "$129/mo", features: ["2 treatments/month", "1 facial every 2 months", "15% off products", "Free aromatherapy add-on"] },
    { name: "Transcend", price: "$199/mo", features: ["4 treatments/month", "Monthly facial", "20% off all services", "Free hot stone upgrade", "Priority scheduling"] },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Membership</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-white p-6 border border-gray-100 ${i === 1 ? "ring-2 ring-indigo-300 shadow-lg" : ""}`}>
              {i === 1 && <span className="text-[10px] font-semibold tracking-widest uppercase text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-3 inline-block">Popular</span>}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-2xl font-bold text-indigo-500 mb-4">{p.price}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <svg className="w-3.5 h-3.5 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center w-full px-6 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-indigo-400 to-purple-500 hover:from-indigo-300 hover:to-purple-400 transition-all">Join Now</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SpaWellness({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Treatments", href: "#" },
            { label: "Gift Cards", href: "#" },
            { label: "Book", href: "#" },
            { label: "Membership", href: "#" },
          ],
        },
        newsletter: {
          title: "Stay Centered",
          subtitle: "Wellness tips, seasonal treatments, and member exclusives.",
          placeholder: "Your email",
        },
        footer: {
          description: "Luxurious spa treatments for mind and body.",
          groups: [
            { title: "Treatments", links: ["Massage", "Facials", "Body Treatments", "Packages"] },
            { title: "Visit", links: ["Location", "Hours", "Gallery", "Amenities"] },
            { title: "Connect", links: ["Contact", "Gift Cards", "Membership", "FAQ"] },
          ],
          socials: ["Instagram", "Facebook", "YouTube"],
          copyright: "\u00a9 2026 SpaWellness. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <TreatmentMenu category={category.slug} variantId={variant.id} />
      <GiftCards category={category.slug} variantId={variant.id} />
      <OnlineBooking category={category.slug} variantId={variant.id} />
      <MembershipPlans category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("beauty", "spa-wellness", SpaWellness);
