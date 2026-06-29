import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import BoldArchetype from "~/components/templates/archetypes/Bold";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Style for";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Everyone";
  const description = hero?.description as string ?? "A modern unisex salon where every style is welcome. Expert cuts, color, and grooming for all.";
  const primaryCta = hero?.primaryCta as string ?? "Book Appointment";
  const secondaryCta = hero?.secondaryCta as string ?? "See Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-violet-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 transition-all shadow-lg shadow-violet-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-violet-600 border border-violet-200 hover:border-violet-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-100 via-fuchsia-50 to-violet-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-violet-200 via-fuchsia-100 to-violet-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">\uD83D\uDC87</div>
                  <p className="text-violet-700 font-medium">For Everyone</p>
                  <p className="text-violet-500 text-xs mt-1">cuts \u00b7 color \u00b7 grooming</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const sectionGradients = ["from-violet-100 to-fuchsia-50", "from-fuchsia-100 to-violet-50", "from-violet-50 to-fuchsia-100", "from-fuchsia-50 to-violet-100", "from-violet-200 to-fuchsia-50", "from-fuchsia-200 to-violet-50"];

function ServiceGrid({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceGrid as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Everything You Need";
  const description = section?.description as string ?? "From classic cuts to bold color \u2014 we do it all";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Haircut", price: "$40+", desc: "Precision cut for any length or style." },
    { name: "Color & Highlights", price: "$90+", desc: "Full color, balayage, highlights, and pastels." },
    { name: "Blowout & Styling", price: "$35+", desc: "Professional blow-dry and styling for any occasion." },
    { name: "Beard Grooming", price: "$25+", desc: "Shape, trim, and oil treatment for a polished look." },
    { name: "Hair Treatments", price: "$30+", desc: "Deep conditioning, keratin, and scalp care." },
    { name: "Kids Cuts", price: "$25+", desc: "Patient, friendly cuts for children of all ages." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">All Services</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} p-6 border border-gray-100 cursor-pointer`}>
              <div className={`aspect-[3/2] rounded-xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl">{["\u2702\uFE0F", "\uD83C\uDFA8", "\uD83D\uDCA8", "\uD83E\uDDD4", "\u2728", "\uD83E\uDDD2"][i]!}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <span className="text-xs font-medium text-violet-500">{s.price}</span>
              </div>
              <p className="text-xs text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.teamProfiles as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet the Stylists";
  const items = section?.items as Array<{ name: string; title: string }> ?? [
    { name: "Alex Rivera", title: "Creative Director" },
    { name: "Jordan Kim", title: "Senior Stylist" },
    { name: "Sam Patel", title: "Color Specialist" },
    { name: "Taylor Chen", title: "Barber & Stylist" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Our Team</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-violet-500 hover:text-violet-600 transition-colors">View All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((t, i) => (
            <motion.a key={t.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group block text-center">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${sectionGradients[i % sectionGradients.length]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/60 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">{["\uD83D\uDC87\u200D\u2640\uFE0F", "\uD83D\uDC87\u200D\u2642\uFE0F", "\uD83C\uDFA8", "\u2702\uFE0F"][i]!}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{t.name}</h3>
              <p className="text-xs text-gray-400">{t.title}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingList({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.pricingList as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Full Price List";
  const description = section?.description as string ?? "Quality service at fair, transparent prices";
  const items = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Women's Haircut", price: "$45" },
    { name: "Men's Haircut", price: "$35" },
    { name: "Kids Haircut (under 12)", price: "$25" },
    { name: "Full Color", price: "$95" },
    { name: "Balayage", price: "$130" },
    { name: "Highlights (partial)", price: "$80" },
    { name: "Blowout", price: "$35" },
    { name: "Beard Trim", price: "$25" },
    { name: "Deep Conditioning", price: "$30" },
    { name: "Keratin Treatment", price: "$150" },
    { name: "Express Manicure", price: "$25" },
    { name: "Eyebrow Wax", price: "$15" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Pricing</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.03, ease }} whileHover={{ x: 4 }} className="flex items-center justify-between py-3 px-4 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer">
              <span className="text-sm text-gray-700">{p.name}</span>
              <span className="text-sm font-semibold text-violet-500">{p.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.bookingForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Reserve Your Spot";
  const description = section?.description as string ?? "Quick and easy online booking. Pick your service, stylist, and time.";
  const cta = section?.cta as string ?? "Book Now";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-violet-500 mb-2 block">Book Online</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Choose Service</label>
                <div className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-400 cursor-pointer">Select service...</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Choose Stylist</label>
                <div className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-400 cursor-pointer">Any available</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Date & Time</label>
                <div className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-400 cursor-pointer">Pick date & time...</div>
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 transition-all shadow-lg shadow-violet-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-violet-100 via-fuchsia-50 to-violet-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">\uD83D\uDCC5</div>
              <p className="text-violet-700 font-medium">Online Booking</p>
              <p className="text-violet-500 text-xs mt-1">available 24/7 \u00b7 instant confirmation</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function UnisexSalon({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Team", href: "#" },
            { label: "Pricing", href: "#" },
            { label: "Book", href: "#" },
          ],
        },
        newsletter: {
          title: "Style Inspiration Weekly",
          subtitle: "Trends, tutorials, and exclusive offers for our community.",
          placeholder: "Your email",
        },
        footer: {
          description: "Modern style for everyone.",
          groups: [
            { title: "Services", links: ["Cuts", "Color", "Styling", "Grooming"] },
            { title: "Team", links: ["Stylists", "Careers", "Gallery", "Reviews"] },
            { title: "Info", links: ["About", "Pricing", "FAQ", "Contact"] },
          ],
          socials: ["Instagram", "TikTok", "Facebook"],
          copyright: "\u00a9 2026 UnisexSalon. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceGrid category={category.slug} variantId={variant.id} />
      <TeamProfiles category={category.slug} variantId={variant.id} />
      <PricingList category={category.slug} variantId={variant.id} />
      <BookingForm category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("beauty", "unisex-salon", UnisexSalon);
