import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Open Tonight \u00B7 21+";
  const headline = hero?.headline as string ?? "The Night Starts Here";
  const description = hero?.description as string ?? "Craft cocktails, curated sounds, and an electric atmosphere. Welcome to the destination where every night is an event.";
  const primaryCta = hero?.primaryCta as string ?? "Reserve Your Night";
  const secondaryCta = hero?.secondaryCta as string ?? "View Events";
  const features = hero?.features as string[] ?? ["Live Music", "VIP Bottle Service", "Rooftop Bar"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-fuchsia-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-900/40 text-fuchsia-300 text-xs font-medium mb-6 border border-fuchsia-800/30">
              <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-fuchsia-50 tracking-tight leading-[1.05]">
              {headline}
            </h1>
            <p className="text-base text-fuchsia-200/50 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-fuchsia-600 hover:bg-fuchsia-500 transition-all shadow-lg shadow-fuchsia-600/30">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-fuchsia-300 border border-fuchsia-700/50 hover:border-fuchsia-600 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-fuchsia-200/30 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-fuchsia-900/50 to-purple-900/50 rotate-12 border border-fuchsia-800/20" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-fuchsia-800/40 to-purple-900/40 -rotate-6 flex items-center justify-center border border-fuchsia-700/20">
                <div className="text-center">
                  <div className="text-5xl mb-3">{'\uD83C\uDF78'}</div>
                  <p className="text-fuchsia-200 font-bold">Craft Cocktails</p>
                  <p className="text-fuchsia-400/60 text-xs mt-1">Signature creations \u00B7 9pm\u20132am</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-2xl bg-fuchsia-600/20 backdrop-blur border border-fuchsia-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-fuchsia-300">DJ</div>
                  <div className="text-[10px] text-fuchsia-400/60">Tonight</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CocktailMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.cocktailMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Liquid Art";
  const subtitle = section?.subtitle as string ?? "Crafted by award-winning mixologists";
  const items = section?.items as Array<{ name: string; desc: string; price: string }> ?? [];
  const gradients = ["from-fuchsia-800/30 to-purple-900/30", "from-purple-800/30 to-fuchsia-900/30", "from-fuchsia-800/30 to-purple-800/30", "from-purple-900/30 to-fuchsia-800/30", "from-fuchsia-900/30 to-purple-800/30", "from-purple-800/30 to-fuchsia-900/30"];
  return (
    <section className="py-20 bg-[#0a0a0f] border-y border-fuchsia-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-fuchsia-500 mb-2 block">Signature Cocktails</span>
          <h2 className="text-3xl font-bold text-fuchsia-50">{heading}</h2>
          <p className="text-fuchsia-200/40 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((c: { name: string; desc: string; price: string }, i: number) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`relative aspect-[3/4] rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 flex flex-col justify-end border border-fuchsia-800/20`}>
                <h3 className="text-lg font-semibold text-fuchsia-100">{c.name}</h3>
                <p className="text-xs text-fuchsia-200/50 mt-1">{c.desc}</p>
                <span className="absolute top-4 right-4 text-sm font-bold text-fuchsia-400">{c.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.eventCalendar as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Upcoming Events";
  const events = section?.events as Array<{ day: string; title: string; desc: string }> ?? [];
  const gradients = ["from-fuchsia-800/30 to-purple-900/30", "from-purple-800/30 to-fuchsia-900/30", "from-fuchsia-800/30 to-purple-800/30", "from-purple-900/30 to-fuchsia-800/30"];
  return (
    <section className="py-20 bg-[#0e0e14]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-fuchsia-500 mb-2 block">This Week</span>
            <h2 className="text-3xl font-bold text-fuchsia-50">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-fuchsia-400 hover:text-fuchsia-300 transition-colors">See All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {events.map((e: { day: string; title: string; desc: string }, i: number) => (
            <motion.div key={e.day} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 border border-fuchsia-800/20 cursor-pointer`}>
              <span className="text-xs font-medium text-fuchsia-400">{e.day}</span>
              <h3 className="text-base font-semibold text-fuchsia-100 mt-2">{e.title}</h3>
              <p className="text-xs text-fuchsia-200/50 mt-1">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VIPSections({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.vipSections as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Elevate Your Night";
  const subtitle = section?.subtitle as string ?? "Exclusive bottle service & VIP packages";
  const tiers = section?.tiers as Array<{ name: string; capacity: string; perks: string[] }> ?? [];
  const gradients = ["from-fuchsia-600/20 to-purple-600/20", "from-fuchsia-700/20 to-purple-700/20", "from-fuchsia-800/20 to-purple-800/20"];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-fuchsia-500 mb-2 block">VIP Experience</span>
          <h2 className="text-3xl font-bold text-fuchsia-50">{heading}</h2>
          <p className="text-fuchsia-200/40 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t: { name: string; capacity: string; perks: string[] }, i: number) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${gradients[i]} p-8 border border-fuchsia-800/20 text-center`}>
              <h3 className="text-lg font-bold text-fuchsia-100">{t.name}</h3>
              <p className="text-xs text-fuchsia-400/60 mt-1 mb-6">{t.capacity}</p>
              <ul className="space-y-3 text-left">
                {t.perks.map((p: string) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-fuchsia-200/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href="#" className="mt-6 inline-flex items-center justify-center w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-fuchsia-600 hover:bg-fuchsia-500 transition-all shadow-lg shadow-fuchsia-600/30">
                Book Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TableBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.tableBooking as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Secure Your Table";
  const description = section?.description as string ?? "Weekends book fast \u2014 reserve ahead";
  const guestOptions = section?.guestOptions as string[] ?? ["2 Guests", "4 Guests", "6 Guests", "8+ Guests"];
  const timeOptions = section?.timeOptions as string[] ?? ["9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM"];
  const buttonText = section?.buttonText as string ?? "Book Your Night";
  return (
    <section className="py-20 bg-[#0e0e14] border-t border-fuchsia-900/20">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-fuchsia-500 mb-2 block">Reservations</span>
          <h2 className="text-3xl font-bold text-fuchsia-50">{heading}</h2>
          <p className="text-fuchsia-200/40 text-sm mt-1">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" className="w-full px-5 py-3.5 bg-fuchsia-900/10 border border-fuchsia-800/30 rounded-xl text-sm text-fuchsia-100 placeholder:text-fuchsia-500/40 focus:outline-none focus:border-fuchsia-500/50 transition-colors" />
            <input type="email" placeholder="Email" className="w-full px-5 py-3.5 bg-fuchsia-900/10 border border-fuchsia-800/30 rounded-xl text-sm text-fuchsia-100 placeholder:text-fuchsia-500/40 focus:outline-none focus:border-fuchsia-500/50 transition-colors" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="date" className="w-full px-5 py-3.5 bg-fuchsia-900/10 border border-fuchsia-800/30 rounded-xl text-sm text-fuchsia-100 focus:outline-none focus:border-fuchsia-500/50 transition-colors" />
            <select className="w-full px-5 py-3.5 bg-fuchsia-900/10 border border-fuchsia-800/30 rounded-xl text-sm text-fuchsia-300 focus:outline-none focus:border-fuchsia-500/50 transition-colors">
              {guestOptions.map((opt: string) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
            <select className="w-full px-5 py-3.5 bg-fuchsia-900/10 border border-fuchsia-800/30 rounded-xl text-sm text-fuchsia-300 focus:outline-none focus:border-fuchsia-500/50 transition-colors">
              {timeOptions.map((opt: string) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <button className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-fuchsia-600 hover:bg-fuchsia-500 transition-all shadow-lg shadow-fuchsia-600/30">
            {buttonText}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default function BarNightlife({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Events", href: "#" },
            { label: "Menu", href: "#" },
            { label: "VIP", href: "#" },
            { label: "Book", href: "#" },
          ],
          cta: { label: "Book a Table", href: "#" },
        },
        newsletter: {
          title: "The Guest List",
          subtitle: "Exclusive event invites, drink specials, and VIP access \u2014 delivered before anyone else.",
        },
        footer: {
          description: "The city's premier nightlife destination. Craft cocktails, live events, unforgettable nights.",
          groups: [
            { title: "Experience", links: ["Cocktails", "Events", "VIP", "Gallery"] },
            { title: "Visit", links: ["Reservations", "Location", "Hours", "Contact"] },
            { title: "Info", links: ["FAQ", "Dress Code", "Privacy", "Careers"] },
          ],
          socials: ["Instagram", "TikTok", "Discord"],
          copyright: "\u00A9 2026 NEON. All rights reserved. 21+",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <CocktailMenu category={category.slug} variantId={variant.id} />
      <EventCalendar category={category.slug} variantId={variant.id} />
      <VIPSections category={category.slug} variantId={variant.id} />
      <TableBooking category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("restaurant", "bar-nightlife", BarNightlife);
