import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = (content?.hero as {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  }) ?? {
    badge: "Luxury wellness awaits",
    headline: "Rejuvenate Your Senses",
    description: "Step into a sanctuary of serenity. Luxury spa treatments designed to restore, refresh, and revitalize.",
    primaryCta: "Explore Treatments",
    secondaryCta: "View Gallery",
  };
  const [h1 = "Rejuvenate", ...hRest] = hero.headline.split(" ");
  const h2 = hRest.join(" ") || "Your Senses";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-pink-100/20" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-purple-500 mb-6">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              {hero.badge}
            </div>
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 tracking-tight leading-[0.92] mb-4">
              {h1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 font-medium">{h2}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{hero.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 transition-all shadow-lg shadow-purple-500/25">{hero.primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-purple-600 border border-purple-200 hover:border-purple-300 transition-all">{hero.secondaryCta}</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[5/6] max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-purple-200 via-pink-100 to-purple-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-purple-700 font-medium text-sm">Pure Serenity</p>
                  <p className="text-purple-500 text-xs mt-1">Award-winning spa experience</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-lg">
                <span className="text-lg">✦</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const treatmentGradients = [
  "from-purple-100 to-pink-50",
  "from-pink-100 to-purple-50",
  "from-purple-50 to-pink-100",
  "from-pink-50 to-purple-100",
  "from-purple-100 to-pink-50",
  "from-pink-100 to-purple-50",
];

function TreatmentMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const treatmentMenu = (content?.treatmentMenu as {
    heading: string;
    subtitle: string;
    treatments: { name: string; duration: string; price: string; desc: string }[];
  }) ?? {
    heading: "Curated Wellness Experiences",
    subtitle: "Every treatment is a journey into tranquility",
    treatments: [
      { name: "Signature Facial", duration: "75 min", price: "$185", desc: "Customized facial with organic serums and micro-current lifting" },
      { name: "Deep Tissue Massage", duration: "60 min", price: "$150", desc: "Therapeutic massage targeting tension and muscle recovery" },
      { name: "Hot Stone Therapy", duration: "90 min", price: "$210", desc: "Warm basalt stones combined with Swedish massage techniques" },
      { name: "Body Scrub & Wrap", duration: "80 min", price: "$195", desc: "Exfoliating sea salt scrub followed by a nourishing seaweed wrap" },
      { name: "Aromatherapy Session", duration: "60 min", price: "$165", desc: "Essential oil blends tailored to your mood and needs" },
      { name: "Couples Massage", duration: "90 min", price: "$380", desc: "Side-by-side massage in our private couples suite" },
    ],
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-500 font-semibold mb-2 block">Our Treatments</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{treatmentMenu.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{treatmentMenu.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {treatmentMenu.treatments.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-purple-200 transition-colors">
              <div className={`w-full h-32 rounded-xl bg-gradient-to-br ${treatmentGradients[i % treatmentGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl text-purple-300/60">✦</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-semibold text-gray-900">{t.name}</h3>
                <span className="text-sm font-medium text-purple-600">{t.price}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {t.duration}
              </div>
              <p className="text-sm text-gray-500">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const galleryGradients = [
  "from-purple-100 to-pink-50",
  "from-pink-100 to-purple-50",
  "from-purple-50 to-pink-100",
  "from-pink-50 to-purple-100",
  "from-purple-100 to-pink-50",
  "from-pink-100 to-purple-50",
];

function SpaGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const spaGallery = (content?.spaGallery as {
    heading: string;
    subtitle: string;
    items: { label: string }[];
  }) ?? {
    heading: "Our Sanctuary",
    subtitle: "A glimpse into your tranquil escape",
    items: [
      { label: "Treatment Rooms" },
      { label: "Relaxation Lounge" },
      { label: "Sauna & Steam" },
      { label: "Outdoor Gardens" },
      { label: "Salt Room" },
      { label: "Couples Suite" },
    ],
  };
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-purple-500 font-semibold mb-2 block">Gallery</span>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900">{spaGallery.heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{spaGallery.subtitle}</p>
          </div>
          <a href="#" className="text-sm text-purple-500 hover:text-purple-600 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {spaGallery.items.map((g, i) => (
            <motion.div key={g.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${galleryGradients[i % galleryGradients.length]} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-sm font-medium text-white">{g.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GiftCards({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const giftCards = (content?.giftCards as {
    heading: string;
    subtitle: string;
    cards: { name: string; price: string; desc: string }[];
  }) ?? {
    heading: "The Gift of Wellness",
    subtitle: "Give the gift of relaxation and rejuvenation",
    cards: [
      { name: "Tranquil Escape", price: "$150", desc: "Choose any 60-min treatment" },
      { name: "Ultimate Relaxation", price: "$300", desc: "Two 90-min treatments + lounge access" },
      { name: "Spa Day", price: "$500", desc: "Full-day access + three treatments + lunch" },
    ],
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-500 font-semibold mb-2 block">Gift Cards</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{giftCards.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{giftCards.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {giftCards.cards.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/80 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-2xl font-light text-purple-600 mb-2">{c.price}</p>
              <p className="text-sm text-gray-500 mb-6">{c.desc}</p>
              <a href="#" className="inline-block px-6 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 transition-all">Purchase Gift Card</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MembershipPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const membershipPlans = (content?.membershipPlans as {
    heading: string;
    subtitle: string;
    plans: { name: string; price: string; per: string; perks: string[]; popular: boolean }[];
  }) ?? {
    heading: "Elevate Your Wellness Journey",
    subtitle: "Exclusive benefits for our cherished members",
    plans: [
      { name: "Silver", price: "$89", per: "/month", perks: ["1 treatment per month", "10% off additional services", "Lounge access", "Guest pass (annual)"], popular: false },
      { name: "Gold", price: "$179", per: "/month", perks: ["2 treatments per month", "20% off additional services", "Lounge + sauna access", "Quarterly guest passes", "Birthday premium treatment"], popular: true },
      { name: "Platinum", price: "$349", per: "/month", perks: ["4 treatments per month", "30% off additional services", "Full facility access", "Monthly guest passes", "Priority booking", "Annual wellness retreat"], popular: false },
    ],
  };
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-purple-500 font-semibold mb-2 block">Memberships</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{membershipPlans.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{membershipPlans.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {membershipPlans.plans.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`p-8 rounded-2xl border ${p.popular ? "border-purple-300 bg-gradient-to-b from-purple-50 to-white shadow-lg" : "border-gray-100 bg-white"}`}>
              {p.popular && <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 mb-4">Most Popular</span>}
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-light text-purple-600">{p.price}</span>
                <span className="text-sm text-gray-400">{p.per}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-purple-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {perk}
                  </li>
                ))}
              </ul>
              <a href="#" className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${p.popular ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 shadow-lg shadow-purple-500/25" : "text-purple-600 border border-purple-200 hover:border-purple-300"}`}>Choose Plan</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WellnessSpa({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Treatments", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Gift Cards", href: "#" },
            { label: "Memberships", href: "#" },
          ],
          cta: { label: "Book Now", href: "#" },
        },
        newsletter: {
          title: "Stay Connected to Serenity",
          subtitle: "Exclusive offers, seasonal treatments, and wellness inspiration delivered to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Where serenity meets luxury. Your sanctuary awaits.",
          groups: [
            { title: "Treatments", links: ["Massage", "Facials", "Body Treatments", "Sauna"] },
            { title: "Visit", links: ["Book Now", "Gallery", "Gift Cards", "Memberships"] },
            { title: "Contact", links: ["(555) 456-7890", "hello@wellnessspa.com", "123 Serenity Blvd", "Mon–Sun 9am–9pm"] },
          ],
          socials: ["Instagram", "Facebook", "Pinterest"],
          copyright: "© 2026 WellnessSpa. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <TreatmentMenu category={category.slug} variantId={variant.id} />
      <SpaGallery category={category.slug} variantId={variant.id} />
      <GiftCards category={category.slug} variantId={variant.id} />
      <MembershipPlans category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("healthcare", "wellness-spa", WellnessSpa);
