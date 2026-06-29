import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const headline = hero?.headline as string ?? "Classic Cuts";
  const headlineSuffix = hero?.headlineSuffix as string ?? "Timeless Style";
  const description = hero?.description as string ?? "Where tradition meets precision. Walk in, sit down, and leave looking your best.";
  const primaryCta = hero?.primaryCta as string ?? "Book Appointment";
  const secondaryCta = hero?.secondaryCta as string ?? "View Services";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-700/40 via-[#0a0a0f] to-stone-900/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: "32px 32px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              {headline}
              <br />
              <span className="text-stone-400">{headlineSuffix}</span>
            </h1>
            <p className="text-base text-stone-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-zinc-600 to-stone-700 hover:from-zinc-500 hover:to-stone-600 transition-all shadow-lg shadow-black/30">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-stone-400 border border-stone-700 hover:border-stone-500 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-zinc-600 via-stone-700 to-zinc-800 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-zinc-500 via-stone-600 to-zinc-700 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">💈</div>
                  <p className="text-white font-medium">Traditional Barbershop</p>
                  <p className="text-stone-400 text-xs mt-1">since 1986</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceGradients = ["from-zinc-700 to-stone-800", "from-stone-700 to-zinc-800", "from-zinc-800 to-stone-700", "from-stone-800 to-zinc-700", "from-zinc-700 to-stone-900", "from-stone-700 to-zinc-800"];

function ServiceMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.serviceMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Traditional Services, Modern Precision";
  const items = section?.items as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Classic Haircut", price: "$35", desc: "Scissors and clipper cut with hot towel finish." },
    { name: "Beard Trim", price: "$25", desc: "Shape and detail with straight razor finish." },
    { name: "Hot Shave", price: "$40", desc: "Traditional straight razor shave with steam towels." },
    { name: "Hair & Beard Combo", price: "$55", desc: "Full haircut + beard trim at a discounted rate." },
    { name: "Royal Package", price: "$80", desc: "Haircut, beard trim, hot shave, and facial." },
    { name: "Kids Cut", price: "$20", desc: "Friendly, patient service for children under 12." },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 mb-2 block">Services & Pricing</span>
          <h2 className="text-3xl font-bold text-white">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${serviceGradients[i % serviceGradients.length]} p-6 border border-white/[0.06] cursor-pointer`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-white">{s.name}</h3>
                <span className="text-xs font-medium text-stone-400">{s.price}</span>
              </div>
              <p className="text-xs text-stone-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BarberProfiles({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.barberProfiles as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your Craft, Their Hands";
  const items = section?.items as Array<{ name: string; title: string }> ?? [
    { name: "Frank Moretti", title: "Master Barber" },
    { name: "David Kim", title: "Traditional Cutter" },
    { name: "Marcus Webb", title: "Beard Specialist" },
    { name: "Tom\u00e1s Rivera", title: "Apprentice Barber" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 mb-2 block">Meet the Barbers</span>
            <h2 className="text-3xl font-bold text-white">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-stone-400 hover:text-stone-300 transition-colors">Meet All &rarr;</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((b, i) => (
            <motion.a key={b.name} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group block text-center">
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${serviceGradients[i % serviceGradients.length]} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">{["💈", "✂️", "🧔", "🔪"][i]!}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white">{b.name}</h3>
              <p className="text-xs text-stone-500">{b.title}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WalkInBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.walkInBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Book Online or Just Drop By";
  const description = section?.description as string ?? "We accommodate walk-ins daily. Book online to secure your preferred time.";
  const hours = section?.hours as string ?? "Mon\u2013Sat \u00b7 9am\u20137pm";
  const cta = section?.cta as string ?? "Book Now";
  return (
    <section className="py-20 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 mb-2 block">Walk-Ins Welcome</span>
            <h2 className="text-3xl font-bold text-white mb-4">{heading}</h2>
            <p className="text-stone-500 text-sm mb-6">{description}</p>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-stone-400 text-sm">
                <svg className="w-4 h-4 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {hours}
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-zinc-600 to-stone-700 hover:from-zinc-500 hover:to-stone-600 transition-all shadow-lg shadow-black/30">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-zinc-700 to-stone-800 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">⏰</div>
              <p className="text-white font-medium">Walk-Ins Always Welcome</p>
              <p className="text-stone-400 text-xs mt-1">or book online</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MembershipPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.membershipPlans as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Join the Club";
  const description = section?.description as string ?? "Save on every visit with a membership plan";
  const items = section?.items as Array<{ name: string; price: string; desc: string; features: string[] }> ?? [
    { name: "Starter", price: "$35/mo", desc: "1 haircut per month", features: ["Haircut", "Hot towel", "10% off products"] },
    { name: "Standard", price: "$60/mo", desc: "2 haircuts per month", features: ["2 haircuts", "Beard trim", "Hot towel", "15% off products"] },
    { name: "Premium", price: "$90/mo", desc: "Unlimited cuts", features: ["Unlimited haircuts", "Unlimited beard trims", "Hot shave monthly", "20% off products", "Priority booking"] },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 mb-2 block">Membership</span>
          <h2 className="text-3xl font-bold text-white">{heading}</h2>
          <p className="text-stone-500 text-sm mt-2">{description}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br from-zinc-700 to-stone-800 p-6 border border-white/[0.06] ${i === 1 ? "ring-2 ring-stone-500" : ""}`}>
              {i === 1 && <span className="text-[10px] font-semibold tracking-widest uppercase text-stone-300 bg-stone-600/50 px-2.5 py-0.5 rounded-full mb-3 inline-block">Popular</span>}
              <h3 className="text-lg font-bold text-white mb-1">{p.name}</h3>
              <p className="text-2xl font-bold text-stone-300 mb-1">{p.price}</p>
              <p className="text-xs text-stone-500 mb-4">{p.desc}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-stone-400">
                    <svg className="w-3.5 h-3.5 text-stone-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className="block text-center w-full px-6 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-zinc-600 to-stone-700 hover:from-zinc-500 hover:to-stone-600 transition-all">Join Now</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BarberShop({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Services", href: "#" },
            { label: "Barbers", href: "#" },
            { label: "Book", href: "#" },
            { label: "Membership", href: "#" },
          ],
        },
        newsletter: {
          title: "The Barber's Journal",
          subtitle: "Tips, styles, and exclusive offers straight to your inbox.",
          placeholder: "Your email",
        },
        footer: {
          description: "Traditional barbershop services since 1986.",
          groups: [
            { title: "Services", links: ["Haircuts", "Beard Trim", "Hot Shave", "Packages"] },
            { title: "Location", links: ["Find Us", "Hours", "Parking", "Contact"] },
            { title: "Member", links: ["Sign Up", "My Plan", "Gift Cards", "FAQ"] },
          ],
          socials: ["Instagram", "Facebook", "X"],
          copyright: "\u00a9 2026 BarberShop. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServiceMenu category={category.slug} variantId={variant.id} />
      <BarberProfiles category={category.slug} variantId={variant.id} />
      <WalkInBooking category={category.slug} variantId={variant.id} />
      <MembershipPlans category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("beauty", "barber", BarberShop);
