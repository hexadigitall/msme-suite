import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "An Epicurean Experience";
  const headline = hero?.headline as string ?? "Art on a Plate, Served with Purpose";
  const description = hero?.description as string ?? "An intimate tasting journey through seasonal ingredients, curated wine pairings, and the relentless pursuit of culinary perfection.";
  const primaryCta = hero?.primaryCta as string ?? "Reserve Your Evening";
  const secondaryCta = hero?.secondaryCta as string ?? "View the Menu";
  const parts = headline.split(", ");
  const firstLine = parts[0] ?? headline;
  const secondLine = parts[1] ?? "";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0c0c0e]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-800/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-zinc-800/20 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <span className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 text-stone-400 text-[11px] tracking-[0.15em] uppercase mb-8">
              <span className="w-1 h-1 rounded-full bg-stone-400" />
              {badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-stone-100 tracking-tight leading-[1.15] mb-6">
              {firstLine},
              <br />
              <span className="italic text-stone-400">{secondLine}</span>
            </h1>
            <p className="text-sm text-stone-500 max-w-sm leading-relaxed mb-10 font-light tracking-wider">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium text-[#0c0c0e] bg-stone-200 hover:bg-white transition-all">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium text-stone-400 border border-stone-700 hover:border-stone-500 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-stone-800 to-zinc-900 rotate-6" />
              <div className="absolute inset-4 rounded-[1.8rem] bg-gradient-to-br from-stone-700 to-zinc-800 -rotate-3 flex items-center justify-center border border-white/5">
                <div className="text-center">
                  <div className="text-5xl mb-4">{'\uD83C\uDF7D\uFE0F'}</div>
                  <p className="text-stone-300 font-serif text-lg italic">Tasting Menu</p>
                  <p className="text-stone-500 text-xs mt-2 tracking-wider">7 Courses \u00B7 $165</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WineMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.wineMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Wine Pairing Menu";
  const subtitle = section?.subtitle as string ?? "Each bottle selected to complement your tasting journey";
  const items = section?.items as Array<{ name: string; region: string; pair: string; price: string }> ?? [];
  return (
    <section className="py-24 bg-[#0c0c0e] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-3 block">Curated Cellar</span>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-100">{heading}</h2>
          <p className="text-stone-500 text-sm mt-2 font-light">{subtitle}</p>
        </motion.div>
        <div className="max-w-4xl mx-auto space-y-1">
          {items.map((w: { name: string; region: string; pair: string; price: string }, i: number) => (
            <motion.div key={w.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }} className="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto] gap-4 items-center py-4 px-6 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
              <div>
                <h3 className="text-sm font-serif text-stone-200 group-hover:text-white transition-colors">{w.name}</h3>
                <p className="text-[11px] text-stone-500 mt-0.5">{w.region} \u00B7 Pairs with {w.pair}</p>
              </div>
              <span className="text-xs text-stone-500 hidden md:block">{w.pair}</span>
              <span className="text-sm font-serif text-stone-400">{w.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrivateDining({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.privateDining as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Exclusive Spaces";
  const spaces = section?.spaces as Array<{ name: string; capacity: string }> ?? [];
  const gradients = ["from-stone-800 to-zinc-900", "from-zinc-800 to-stone-900", "from-stone-900 to-zinc-800", "from-zinc-900 to-stone-800"];
  return (
    <section className="py-24 bg-[#111113]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-2 block">Private Dining</span>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-100">{heading}</h2>
          </div>
          <a href="#" className="text-xs tracking-wider uppercase text-stone-400 hover:text-stone-200 transition-colors">Inquire \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {spaces.map((s: { name: string; capacity: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`relative aspect-[3/4] rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 flex flex-col justify-end border border-white/5`}>
                <h3 className="text-lg font-serif text-stone-200">{s.name}</h3>
                <p className="text-xs text-stone-500 mt-1">{s.capacity}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChefsTable({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.chefsTable as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "A Seat at the Pass";
  const description = section?.description as string ?? "";
  const perks = section?.perks as string[] ?? [];
  const cta = section?.cta as string ?? "Book the Chef's Table";
  const price = section?.price as string ?? "$225 per person";
  return (
    <section className="py-24 bg-[#0c0c0e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-3 block">Chef's Table</span>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-100 mb-4">{heading}</h2>
            <p className="text-sm text-stone-500 leading-relaxed mb-6 font-light">
              {description}
            </p>
            <ul className="space-y-3 mb-8">
              {perks.map((item: string) => (
                <li key={item} className="flex items-center gap-3 text-sm text-stone-400">
                  <span className="w-1 h-1 rounded-full bg-stone-500" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center gap-2 px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-medium text-stone-200 border border-stone-700 hover:border-stone-500 transition-all">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-stone-800 to-zinc-900 flex items-center justify-center border border-white/5">
              <div className="text-center">
                <span className="text-6xl mb-4 block">{'\uD83D\uDC68\u200D\uD83C\uDF73'}</span>
                <p className="text-stone-300 font-serif italic">Chef's Table Experience</p>
                <p className="text-stone-500 text-xs mt-2">{price}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ReservationForm({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.reservationForm as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Secure Your Evening";
  const description = section?.description as string ?? "We look forward to hosting you";
  const guestOptions = section?.guestOptions as string[] ?? ["2 Guests", "3 Guests", "4 Guests", "5 Guests", "6+ Guests"];
  const timeOptions = section?.timeOptions as string[] ?? ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"];
  const buttonText = section?.buttonText as string ?? "Confirm Reservation";
  return (
    <section className="py-24 bg-[#111113] border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-3 block">Reservations</span>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-100 mb-3">{heading}</h2>
          <p className="text-sm text-stone-500 font-light">{description}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input type="text" placeholder="Full Name" className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors" />
            <input type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <input type="date" className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-200 focus:outline-none focus:border-stone-500 transition-colors" />
            <select className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-400 focus:outline-none focus:border-stone-500 transition-colors">
              {guestOptions.map((opt: string) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
            <select className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-400 focus:outline-none focus:border-stone-500 transition-colors">
              {timeOptions.map((opt: string) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <textarea rows={3} placeholder="Special requests or dietary restrictions" className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-stone-500 transition-colors" />
          <button className="w-full py-4 text-xs tracking-[0.2em] uppercase font-medium text-[#0c0c0e] bg-stone-200 hover:bg-white transition-all rounded-xl">
            {buttonText}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default function FineDining({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Menu", href: "#" },
            { label: "Wine", href: "#" },
            { label: "Private Dining", href: "#" },
            { label: "Reservations", href: "#" },
          ],
        },
        newsletter: {
          title: "The Chronicle",
          subtitle: "Seasonal menu previews, exclusive event invitations, and behind-the-scenes stories from our kitchen.",
        },
        footer: {
          description: "Fine dining \u00B7 Tasting menus \u00B7 Curated wine pairings",
          groups: [
            { title: "Dining", links: ["Tasting Menu", "Wine List", "Private Dining", "Chef's Table"] },
            { title: "Visit", links: ["Reservations", "Location", "Hours", "Attire"] },
            { title: "Contact", links: ["(212) 555-0198", "info@miseenplace.com", "Press", "Careers"] },
          ],
          socials: ["Instagram", "Tock", "Wine Spectator"],
          copyright: "\u00A9 2026 Mise en Place. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <WineMenu category={category.slug} variantId={variant.id} />
      <PrivateDining category={category.slug} variantId={variant.id} />
      <ChefsTable category={category.slug} variantId={variant.id} />
      <ReservationForm category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("restaurant", "fine-dining", FineDining);
