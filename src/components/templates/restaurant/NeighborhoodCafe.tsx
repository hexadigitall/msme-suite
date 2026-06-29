import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Your Neighborhood Spot \u00B7 Open Daily";
  const headline = hero?.headline as string ?? "Good Vibes, Great Coffee";
  const description = hero?.description as string ?? "Where friends meet, ideas brew, and every cup is made with care. Your daily ritual starts here.";
  const primaryCta = hero?.primaryCta as string ?? "Order Online";
  const secondaryCta = hero?.secondaryCta as string ?? "View Menu";
  const features = hero?.features as string[] ?? ["Free Wi-Fi", "Pet Friendly", "Plant-Based Options"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-200/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05]">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-emerald-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-600 border border-emerald-200 hover:border-emerald-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 rotate-12" />
              <div className="absolute inset-6 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-green-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-3">{'\u2615'}</div>
                  <p className="text-emerald-800 font-medium">Brewed with Love</p>
                  <p className="text-emerald-600 text-xs mt-1">Small batch \u00B7 locally roasted</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DailySpecials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.dailySpecials as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Today's Fresh Picks";
  const items = section?.items as Array<{ name: string; desc: string; price: string }> ?? [];
  const gradients = ["from-emerald-100 to-teal-50", "from-teal-100 to-emerald-50", "from-emerald-100 to-green-50", "from-teal-50 to-emerald-100", "from-emerald-50 to-teal-100", "from-green-50 to-emerald-100"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Daily Specials</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Full Menu \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((s: { name: string; desc: string; price: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${gradients[i]} p-5 flex flex-col justify-end relative overflow-hidden`}>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-emerald-700">{s.price}</span>
                <h3 className="text-base font-semibold text-gray-900">{s.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramFeed({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.instagramFeed as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "From Our Feed";
  const posts = section?.posts as Array<{ emoji: string; label: string }> ?? [];
  const gradients = ["from-emerald-100 to-teal-50", "from-teal-100 to-emerald-50", "from-emerald-100 to-green-50", "from-teal-50 to-emerald-100", "from-emerald-50 to-teal-100", "from-green-50 to-emerald-100", "from-teal-100 to-emerald-50", "from-emerald-100 to-teal-50"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">@NeighborhoodCafe</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">Follow Us \u2192</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {posts.map((p: { emoji: string; label: string }, i: number) => (
            <motion.div key={p.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className={`aspect-square rounded-xl bg-gradient-to-br ${gradients[i]} flex flex-col items-center justify-center cursor-pointer`}>
              <span className="text-3xl mb-1">{p.emoji}</span>
              <span className="text-xs font-medium text-gray-600">{p.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoyaltyProgram({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.loyaltyProgram as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your 10th Cup is on Us";
  const description = section?.description as string ?? "Join our loyalty program and earn rewards with every visit. It's our way of saying thank you for being part of the neighborhood.";
  const steps = section?.steps as Array<{ step: string; title: string; desc: string }> ?? [];
  const cta = section?.cta as string ?? "Join Free Today";
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Loyalty Program</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-6">
              {steps.map((s: { step: string; title: string; desc: string }, i: number) => (
                <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-start gap-4">
                  <span className="text-lg font-bold text-emerald-400 w-8">{s.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{s.title}</h3>
                    <p className="text-xs text-gray-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
            <div className="aspect-square max-w-sm mx-auto rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center">
              <div className="text-center">
                <span className="text-5xl mb-3 block">{'\uD83C\uDF81'}</span>
                <p className="text-emerald-800 font-semibold">Free Drink on Us</p>
                <p className="text-emerald-600 text-xs mt-1">After every 9 purchases</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function NeighborhoodCafe({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Menu", href: "#" },
            { label: "Specials", href: "#" },
            { label: "Gallery", href: "#" },
            { label: "Order", href: "#" },
          ],
          cta: { label: "Order Online", href: "#" },
        },
        newsletter: {
          title: "The Daily Brew",
          subtitle: "New menu items, seasonal specials, and loyalty rewards \u2014 sent straight to your inbox.",
        },
        footer: {
          description: "Your daily spot for great coffee, good food, and even better company.",
          groups: [
            { title: "Menu", links: ["Coffee", "Food", "Pastries", "Seasonal"] },
            { title: "Visit", links: ["Order Online", "Catering", "Events", "Contact"] },
            { title: "Hours", links: ["Mon\u2013Fri: 6am\u20137pm", "Sat\u2013Sun: 7am\u20136pm"] },
          ],
          socials: ["Instagram", "Facebook", "TikTok"],
          copyright: "\u00A9 2026 Neighborhood Cafe. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <DailySpecials category={category.slug} variantId={variant.id} />
      <InstagramFeed category={category.slug} variantId={variant.id} />
      <LoyaltyProgram category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("restaurant", "cafe", NeighborhoodCafe);
