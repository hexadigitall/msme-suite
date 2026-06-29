import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SidebarArchetype from "~/components/templates/archetypes/Sidebar";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Since 1998 \u00B7 Come as You Are";
  const headline = hero?.headline as string ?? "Where the Hearth Gathers";
  const description = hero?.description as string ?? "Warm fires, hearty meals, and the kind of hospitality that feels like home. Welcome to the table.";
  const primaryCta = hero?.primaryCta as string ?? "View the Menu";
  const secondaryCta = hero?.secondaryCta as string ?? "Make a Reservation";
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/30 text-amber-300 text-xs font-medium mb-6 border border-amber-800/30">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-amber-50 tracking-tight leading-[1.05]">
              {headline}
            </h1>
            <p className="text-base text-amber-200/60 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-[#0a0a0f] bg-amber-400 hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-amber-300 border border-amber-700/50 hover:border-amber-600 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-900/50 to-amber-950/50 rotate-6 border border-amber-800/20" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-amber-800/40 to-amber-900/40 -rotate-3 flex items-center justify-center border border-amber-700/20">
                <div className="text-center">
                  <div className="text-5xl mb-3">{'\uD83D\uDD2B'}</div>
                  <p className="text-amber-200 font-semibold">Family-Style Dining</p>
                  <p className="text-amber-400/60 text-xs mt-1">Gather around the table</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChalkboardMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.chalkboardMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Tonight's Offerings";
  const subtitle = section?.subtitle as string ?? "Fresh from the kitchen \u00B7 made from scratch";
  const items = section?.items as Array<{ name: string; desc: string; price: string }> ?? [];
  return (
    <section className="py-20 bg-[#0a0a0f] border-y border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500/80 mb-2 block font-mono">~ Chalkboard Menu ~</span>
          <h2 className="text-3xl font-bold text-amber-50">{heading}</h2>
          <p className="text-amber-200/40 text-sm mt-1 font-mono">{subtitle}</p>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-4">
          {items.map((item: { name: string; desc: string; price: string }, i: number) => (
            <motion.div key={item.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} className="flex items-center justify-between py-4 border-b border-amber-900/20">
              <div>
                <h3 className="text-lg font-semibold text-amber-100">{item.name}</h3>
                <p className="text-sm text-amber-200/50">{item.desc}</p>
              </div>
              <span className="text-lg font-bold text-amber-400">{item.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeasonalSpecials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.seasonalSpecials as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What's Fresh This Season";
  const items = section?.items as Array<{ name: string; badge: string }> ?? [];
  const gradients = ["from-amber-800/40 to-amber-900/40", "from-amber-700/40 to-amber-800/40", "from-amber-800/40 to-amber-900/40", "from-amber-700/40 to-amber-800/40"];
  return (
    <section className="py-20 bg-[#0e0e14]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500/80 mb-2 block">Seasonal Specials</span>
            <h2 className="text-3xl font-bold text-amber-50">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">View All \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((s: { name: string; badge: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`relative aspect-[4/5] rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 flex flex-col justify-end border border-amber-800/20`}>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-medium border border-amber-700/30">{s.badge}</span>
                <h3 className="text-base font-semibold text-amber-100">{s.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.eventsCalendar as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Weekly Gatherings";
  const subtitle = section?.subtitle as string ?? "Something special every night";
  const events = section?.events as Array<{ day: string; title: string; desc: string }> ?? [];
  const gradients = ["from-amber-800/30 to-amber-900/30", "from-amber-700/30 to-amber-800/30", "from-amber-800/30 to-amber-900/30", "from-amber-700/30 to-amber-800/30"];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500/80 mb-2 block">Events</span>
          <h2 className="text-3xl font-bold text-amber-50">{heading}</h2>
          <p className="text-amber-200/40 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {events.map((e: { day: string; title: string; desc: string }, i: number) => (
            <motion.div key={e.day} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${gradients[i]} p-6 text-center border border-amber-800/20 cursor-pointer`}>
              <span className="text-2xl font-bold text-amber-400">{e.day}</span>
              <h3 className="text-base font-semibold text-amber-100 mt-2">{e.title}</h3>
              <p className="text-xs text-amber-200/50 mt-1">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function RusticTavern({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SidebarArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Menu", href: "#" },
            { label: "Specials", href: "#" },
            { label: "Events", href: "#" },
            { label: "Our Story", href: "#" },
          ],
        },
        newsletter: {
          title: "The Tavern Chronicle",
          subtitle: "Seasonal menus, event invites, and hearthside stories \u2014 straight from our kitchen.",
        },
        footer: {
          description: "Good food, warm fires, and the heart of the community since 1998.",
          groups: [
            { title: "Menu", links: ["Dinner", "Desserts", "Wine List", "Seasonal"] },
            { title: "Visit", links: ["Reservations", "Private Events", "Contact", "Directions"] },
            { title: "Hours", links: ["Mon\u2013Thu: 4pm\u201310pm", "Fri\u2013Sat: 12pm\u201311pm", "Sunday: 12pm\u20139pm"] },
          ],
          socials: ["Instagram", "Facebook", "Yelp"],
          copyright: "\u00A9 2026 Rustic Tavern. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ChalkboardMenu category={category.slug} variantId={variant.id} />
      <SeasonalSpecials category={category.slug} variantId={variant.id} />
      <EventsCalendar category={category.slug} variantId={variant.id} />
    </SidebarArchetype>
  );
}

registerTemplate("restaurant", "rustic", RusticTavern);
