import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Farm Fresh — Direct to You";
  const headline = hero?.headline as string ?? "From Our Fields to Your Table";
  const description = hero?.description as string ?? "Hand-picked produce, pasture-raised meats, and artisan dairy — delivered straight from our family farm to your doorstep.";
  const primaryCta = hero?.primaryCta as string ?? "Shop Fresh Produce";
  const secondaryCta = hero?.secondaryCta as string ?? "Visit the Farm";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-green-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-green-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-green-500">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-green-500 hover:bg-green-600 transition-all shadow-lg shadow-green-500/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-green-600 border border-green-200 hover:border-green-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-green-100 via-emerald-50 to-lime-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-green-200 via-emerald-100 to-lime-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🌱</div>
                  <p className="text-green-700 font-medium">Farm Fresh</p>
                  <p className="text-green-500 text-xs mt-1">harvested daily · delivered weekly</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const gradients = ["from-red-100 to-orange-50", "from-green-100 to-lime-50", "from-yellow-100 to-amber-50", "from-amber-100 to-yellow-50", "from-orange-100 to-yellow-50", "from-rose-100 to-red-50"];
const zoneGradients = ["from-green-100 to-emerald-50", "from-emerald-100 to-teal-50", "from-teal-100 to-cyan-50", "from-cyan-100 to-sky-50"];
const seasonGradients = ["from-pink-100 to-rose-50", "from-yellow-100 to-amber-50", "from-orange-100 to-red-50", "from-blue-100 to-indigo-50"];

function ProduceCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.produceCatalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Fresh from the Harvest";
  const items = section?.items as Array<{ name: string; price: string; badge?: string }> ?? [
    { name: "Heirloom Tomatoes", price: "$4.99/lb", badge: "Organic" },
    { name: "Organic Kale", price: "$3.49/bunch", badge: "Organic" },
    { name: "Free-Range Eggs", price: "$6.99/dozen", badge: "Organic" },
    { name: "Raw Honey", price: "$12.99/jar", badge: "Organic" },
    { name: "Artisan Cheese", price: "$8.99/block", badge: "Organic" },
    { name: "Pasture-Raised Chicken", price: "$9.99/lb", badge: "Organic" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-green-500 mb-2 block">Our Produce</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          </div>
          <a href="#" className="text-sm text-green-600 hover:text-green-700 transition-colors">View All →</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p: { name: string; price: string; badge?: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${gradients[i]} mb-3 relative overflow-hidden`}>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 backdrop-blur text-[11px] font-medium text-gray-600">{p.badge ?? "Organic"}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FarmStory({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.farmStory as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Cultivating Quality for Three Generations";
  const description = section?.description as string ?? "What started as a small family plot has grown into a thriving farm serving over 500 families. We believe in regenerative agriculture, treating the land with respect so it can nourish us in return.";
  const stats = section?.stats as Array<{ label: string; value: string }> ?? [
    { label: "Years Farming", value: "60+" },
    { label: "Families Served", value: "500+" },
    { label: "Acres Organic", value: "120" },
  ];
  const titleParts = heading.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-green-500 mb-4 block">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] mb-6">
            {firstPart && <>{firstPart}<br /></>}
            <span className="text-green-500">{lastWord}</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">{description}</p>
          <div className="grid grid-cols-3 gap-8 mt-12 max-w-lg mx-auto">
            {stats.map((s: { label: string; value: string }, i: number) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }}>
                <div className="text-2xl font-bold text-green-500">{s.value}</div>
                <div className="text-xs text-gray-400 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DeliveryZones({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.deliveryZones as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "We Bring the Farm to You";
  const zones = section?.zones as Array<{ name: string; radius: string; fee: string; eta: string }> ?? [
    { name: "Local Express", radius: "25 mi", fee: "Free", eta: "Same Day" },
    { name: "Metro Area", radius: "50 mi", fee: "$4.99", eta: "Next Day" },
    { name: "Regional", radius: "100 mi", fee: "$9.99", eta: "2-3 Days" },
    { name: "Nationwide", radius: "Continental US", fee: "$14.99", eta: "3-5 Days" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-green-500 mb-2 block">Delivery Zones</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {zones.map((z: { name: string; radius: string; fee: string; eta: string }, i: number) => (
            <motion.div key={z.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${zoneGradients[i]} p-6 text-center`}>
              <h3 className="text-base font-semibold text-gray-900">{z.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{z.radius}</p>
              <div className="mt-4 space-y-1">
                <p className="text-sm font-medium text-green-700">{z.fee}</p>
                <p className="text-xs text-gray-500">{z.eta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeasonalCalendar({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.seasonalCalendar as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "What's in Season";
  const seasons = section?.seasons as Array<{ name: string; months: string; highlights: string }> ?? [
    { name: "Spring", months: "Mar — May", highlights: "Asparagus, Strawberries, Peas" },
    { name: "Summer", months: "Jun — Aug", highlights: "Tomatoes, Corn, Peaches" },
    { name: "Fall", months: "Sep — Nov", highlights: "Pumpkins, Apples, Root Veg" },
    { name: "Winter", months: "Dec — Feb", highlights: "Citrus, Greens, Squash" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-green-500 mb-2 block">Seasonal Calendar</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {seasons.map((s: { name: string; months: string; highlights: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${seasonGradients[i]} p-6`}>
              <h3 className="text-lg font-bold text-gray-900">{s.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{s.months}</p>
              <p className="text-sm text-gray-600 mt-3">{s.highlights}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FarmDirect({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Produce", href: "#" },
            { label: "Our Farm", href: "#" },
            { label: "Delivery Zones", href: "#" },
            { label: "Seasonal", href: "#" },
          ],
        },
        newsletter: {
          title: "The Farm Report",
          subtitle: "Weekly harvest updates, seasonal recipes, and farmstand specials.",
          placeholder: "Your email",
        },
        footer: {
          description: "Farm-fresh produce and artisan goods, direct from our family to yours.",
          groups: [
            { title: "Shop", links: ["Produce", "Dairy & Eggs", "Meat", "Pantry"] },
            { title: "Our Farm", links: ["Our Story", "Farming Practices", "Team", "Gallery"] },
            { title: "Support", links: ["Delivery Zones", "FAQ", "Contact", "Gift Cards"] },
          ],
          socials: ["Instagram", "Facebook", "YouTube"],
          copyright: "© 2026 FarmDirect. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ProduceCatalog category={category.slug} variantId={variant.id} />
      <FarmStory category={category.slug} variantId={variant.id} />
      <DeliveryZones category={category.slug} variantId={variant.id} />
      <SeasonalCalendar category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("food-grocery", "farm-direct", FarmDirect);
