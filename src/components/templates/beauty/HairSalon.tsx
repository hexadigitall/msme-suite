import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Your Hair";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Your Crown";
  const description = hero?.description as string ?? "Premium haircare and styling services tailored to your unique look. Book with our award-winning stylists.";
  const primaryCta = hero?.primaryCta as string ?? "Book Appointment";
  const secondaryCta = hero?.secondaryCta as string ?? "Our Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-pink-100/60 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-pink-500">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 transition-all shadow-lg shadow-pink-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-pink-600 border border-pink-200 hover:border-pink-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-pink-100 via-rose-50 to-pink-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-pink-200 via-rose-100 to-pink-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">💇‍♀️</div>
                  <p className="text-pink-700 font-medium">Premium Salon</p>
                  <p className="text-pink-500 text-xs mt-1">cut · color · style</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceGradients = ["from-pink-100 to-rose-50", "from-rose-100 to-pink-50", "from-pink-50 to-rose-100", "from-rose-50 to-pink-100", "from-pink-200 to-rose-100", "from-rose-200 to-pink-100"];

function ServiceMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Expert Care, Every Visit";
  const description = section?.description as string ?? "Discover our full range of salon services";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Haircut & Styling", price: "$65+", desc: "Precision cut tailored to your face shape and lifestyle." },
    { name: "Color & Highlights", price: "$120+", desc: "Full color, balayage, highlights, and creative color." },
    { name: "Blowout & Finish", price: "$45+", desc: "Sleek blowouts, curls, and formal styling." },
    { name: "Hair Treatment", price: "$35+", desc: "Deep conditioning, keratin, and scalp treatments." },
    { name: "Bridal Package", price: "$250+", desc: "Full bridal hair consultation, trial, and day-of styling." },
    { name: "Extensions", price: "$200+", desc: "Tape-in, clip-in, and fusion extensions." },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Premium Services</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group rounded-2xl bg-gradient-to-br ${s.gradient} p-6 border border-gray-100 cursor-pointer">
              <div className={`aspect-[3/2] rounded-xl bg-gradient-to-br ${serviceGradients[i % serviceGradients.length]} mb-4 flex items-center justify-center`}>
                <span className="text-3xl">{["✂️", "🎨", "💨", "✨", "💍", "🔗"][i]!}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
                <span className="text-xs font-medium text-pink-500">{s.price}</span>
              </div>
              <p className="text-xs text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StylistPortfolio({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.stylistPortfolio as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Your Stylists";
  const items = section?.items as Array<{ name: string; title: string }> ?? [
    { name: "Sophie Laurent", title: "Master Stylist" },
    { name: "Marcus Chen", title: "Color Specialist" },
    { name: "Aria Patel", title: "Creative Director" },
    { name: "James Okafor", title: "Barber & Stylist" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Our Team</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-pink-500 hover:text-pink-600 transition-colors">View All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((s, i) => (
            <motion.a key={s.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group block text-center">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${serviceGradients[i % serviceGradients.length]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/60 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">{["💇‍♀️", "🎨", "✨", "💈"][i]!}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{s.name}</h3>
              <p className="text-xs text-gray-400">{s.title}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function OnlineBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.onlineBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book Your Appointment Online";
  const description = section?.description as string ?? "Choose your service, pick a stylist, and select a time that works for you. Instant confirmation.";
  const steps = section?.steps as string[] ?? ["Choose Service", "Pick Stylist", "Select Time", "Confirm & Go"];
  const cta = section?.cta as string ?? "Book Now";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Easy Booking</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm mb-6">{description}</p>
            <div className="space-y-3 mb-6">
              {steps.map((step: string, i: number) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-pink-100 text-pink-600 text-xs font-semibold flex items-center justify-center">{i + 1}</span>
                  <span className="text-sm text-gray-600">{step}</span>
                </div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 transition-all shadow-lg shadow-pink-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-pink-100 via-rose-50 to-pink-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-pink-700 font-medium">Online Scheduling</p>
              <p className="text-pink-500 text-xs mt-1">available 24/7</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductShop({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productShop as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Professional Products";
  const items = section?.items as Array<{ name: string; price: string }> ?? [
    { name: "Volumizing Shampoo", price: "$28" },
    { name: "Repair Conditioner", price: "$32" },
    { name: "Styling Cream", price: "$24" },
    { name: "Hair Oil Serum", price: "$36" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-2 block">Shop</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-pink-500 hover:text-pink-600 transition-colors">Shop All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${serviceGradients[i % serviceGradients.length]} mb-3 relative overflow-hidden flex items-center justify-center`}>
                <span className="text-4xl">{["🧴", "🧪", "✨", "💧"][i]!}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-pink-500">{p.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HairSalon({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Stylists", href: "#" },
            { label: "Book", href: "#" },
            { label: "Shop", href: "#" },
          ],
        },
        newsletter: {
          title: "Stay in the Loop",
          subtitle: "Get exclusive offers, style tips, and new service announcements.",
          placeholder: "Your email",
        },
        footer: {
          description: "Premium salon services tailored to you.",
          groups: [
            { title: "Services", links: ["Haircuts", "Color", "Styling", "Treatments"] },
            { title: "Company", links: ["About", "Careers", "Gallery", "Reviews"] },
            { title: "Support", links: ["Contact", "FAQ", "Cancellations", "Gift Cards"] },
          ],
          socials: ["Instagram", "Facebook", "TikTok"],
          copyright: "\u00a9 2026 HairSalon. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <StylistPortfolio category={category.slug} variantId={variant.id} />
      <OnlineBooking category={category.slug} variantId={variant.id} />
      <ProductShop category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("beauty", "hair-salon", HairSalon);
