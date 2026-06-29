import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const galleryGradients = ["from-rose-100 to-pink-50", "from-indigo-100 to-blue-50", "from-green-100 to-emerald-50", "from-orange-100 to-amber-50", "from-red-100 to-rose-50", "from-violet-100 to-purple-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Premium Catering Services";
  const headline = hero?.headline as string ?? "Exceptional Events Extraordinary Flavors";
  const description = hero?.description as string ?? "Full-service catering for weddings, corporate events, and private celebrations. Custom menus crafted to impress.";
  const primaryCta = hero?.primaryCta as string ?? "View Packages";
  const secondaryCta = hero?.secondaryCta as string ?? "Book a Consultation";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-violet-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-violet-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-violet-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-violet-500 hover:bg-violet-600 transition-all shadow-lg shadow-violet-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-violet-600 border border-violet-200 hover:border-violet-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-violet-200 via-purple-100 to-fuchsia-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🍽️</div>
                  <p className="text-violet-700 font-medium">Premium Catering</p>
                  <p className="text-violet-500 text-xs mt-1">custom menus · exceptional service</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const eventTypes = ["All", "Wedding", "Corporate", "Private Party", "Festival"];

const packageGradients = ["from-gray-100 to-slate-50", "from-amber-100 to-yellow-50", "from-violet-100 to-purple-50", "from-fuchsia-100 to-pink-50", "from-blue-100 to-indigo-50", "from-rose-100 to-pink-50"];

function MenuPackages({ category, variantId }: { category: string; variantId: string }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const content = getContent(category, variantId);
  const section = content?.menuPackages as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Packages for Every Occasion";
  const items = section?.items as Array<{ name: string; eventType: string; price: string; items: string }> ?? [
    { name: "Silver", eventType: "Corporate", price: "From $45/pp", items: "3-course plated or buffet" },
    { name: "Gold", eventType: "Wedding", price: "From $75/pp", items: "5-course with hors d'oeuvres" },
    { name: "Platinum", eventType: "Private Party", price: "From $110/pp", items: "Full custom menu + bar" },
    { name: "Diamond", eventType: "Festival", price: "From $150/pp", items: "Multi-station gourmet experience" },
    { name: "Executive", eventType: "Corporate", price: "From $55/pp", items: "Working lunch or cocktail reception" },
    { name: "Grand", eventType: "Wedding", price: "From $95/pp", items: "Full-service plated dinner + late night" },
  ];
  const filtered = activeFilter === "All" ? items : items.filter((p: { eventType: string }) => p.eventType === activeFilter);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Menu Packages</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {eventTypes.map((e) => (
            <button key={e} onClick={() => setActiveFilter(e)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === e ? "bg-violet-500 text-white shadow-md" : "bg-white text-gray-500 border border-gray-200 hover:border-violet-200"
              }`}>
              {e}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeFilter} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((p: { name: string; eventType: string; price: string; items: string }, i: number) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${packageGradients[i]} p-6`}>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/70 text-[11px] font-semibold text-gray-600 mb-3">{p.eventType}</span>
                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{p.items}</p>
                <p className="text-sm font-semibold text-violet-600 mt-3">{p.price}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ClientGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.clientGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Past Events";
  const items = section?.items as Array<{ name: string; badge?: string }> ?? [
    { name: "Grand Ballroom Wedding", badge: "Event" },
    { name: "Corporate Gala", badge: "Event" },
    { name: "Garden Party", badge: "Event" },
    { name: "Rooftop Reception", badge: "Event" },
    { name: "Holiday Banquet", badge: "Event" },
    { name: "Intimate Dinner", badge: "Event" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Gallery</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-violet-600 hover:text-violet-700 transition-colors">Full Gallery →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((g: { name: string; badge?: string }, i: number) => (
            <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${galleryGradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{g.badge ?? "Event"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{g.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingForm({ category, variantId }: { category: string; variantId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [event, setEvent] = useState("");
  const [guests, setGuests] = useState("");
  const content = getContent(category, variantId);
  const section = content?.bookingForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book Your Event";
  const subtitle = section?.subtitle as string ?? "Tell us about your event and we'll craft the perfect menu";
  const namePlaceholder = section?.namePlaceholder as string ?? "Full Name";
  const emailPlaceholder = section?.emailPlaceholder as string ?? "Email Address";
  const eventPlaceholder = section?.eventPlaceholder as string ?? "Event Type (Wedding, Corporate, etc.)";
  const guestsPlaceholder = section?.guestsPlaceholder as string ?? "Estimated Guest Count";
  const submitCta = section?.submitCta as string ?? "Submit Booking Request";
  return (
    <section className="py-20 bg-violet-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Booking</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="max-w-lg mx-auto">
          <div className="space-y-4">
            <input type="text" placeholder={namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300/30 focus:border-violet-300 transition-all" />
            <input type="email" placeholder={emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300/30 focus:border-violet-300 transition-all" />
            <input type="text" placeholder={eventPlaceholder} value={event} onChange={(e) => setEvent(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300/30 focus:border-violet-300 transition-all" />
            <input type="text" placeholder={guestsPlaceholder} value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300/30 focus:border-violet-300 transition-all" />
            <button className="w-full px-8 py-3.5 rounded-xl text-sm font-medium text-white bg-violet-500 hover:bg-violet-600 transition-all">{submitCta}</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function CateringService({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Packages", href: "#" },
            { label: "Events", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Book", href: "#" },
          ],
        },
        newsletter: {
          title: "Get Event Inspiration",
          subtitle: "Seasonal menu ideas, trend reports, and exclusive catering offers.",
          placeholder: "Your email",
        },
        footer: {
          description: "Premium full-service catering for unforgettable events. Custom menus, exceptional service.",
          groups: [
            { title: "Packages", links: ["Wedding", "Corporate", "Private Party", "Festival"] },
            { title: "Services", links: ["Full Service", "Drop Off", "Bar Service", "Rentals"] },
            { title: "Company", links: ["About Us", "Our Team", "Testimonials", "Careers"] },
          ],
          socials: ["Instagram", "Pinterest", "LinkedIn"],
          copyright: "© 2026 EliteCater. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <MenuPackages category={category.slug} variantId={variant.id} />
      <ClientGallery category={category.slug} variantId={variant.id} />
      <BookingForm category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("food-grocery", "catering", CateringService);
