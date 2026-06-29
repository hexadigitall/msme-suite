import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import BoldArchetype from "~/components/templates/archetypes/Bold";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

const planGradients = ["from-emerald-100 to-teal-50", "from-teal-100 to-cyan-50", "from-green-100 to-emerald-50", "from-lime-100 to-green-50"];

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Meal Prep — Made Easy";
  const headline = hero?.headline as string ?? "Your Week Prepped & Ready";
  const description = hero?.description as string ?? "Nutritionally balanced, chef-prepared meals delivered weekly. Choose your plan, pick your meals, and enjoy more time for what matters.";
  const primaryCta = hero?.primaryCta as string ?? "View Meal Plans";
  const secondaryCta = hero?.secondaryCta as string ?? "How It Works";
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-100/50 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-emerald-600">{badge}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="text-emerald-400">{lastWord}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white bg-emerald-400 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-400/25">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-600 border border-emerald-200 hover:border-emerald-300 transition-all">
                {secondaryCta}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 rotate-12" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-green-200 -rotate-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3">🥗</div>
                  <p className="text-emerald-700 font-medium">Meal Prep</p>
                  <p className="text-emerald-500 text-xs mt-1">balanced · delicious · convenient</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MealPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.mealPlans as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "A Plan for Every Goal";
  const subtitle = section?.subtitle as string ?? "Dietitian-designed meals tailored to your lifestyle";
  const items = section?.items as Array<{ name: string; meals: string; cals: string; price: string }> ?? [
    { name: "Balanced", meals: "5 meals/week", cals: "450-550/meal", price: "$59.99/week" },
    { name: "High Protein", meals: "5 meals/week", cals: "550-650/meal", price: "$64.99/week" },
    { name: "Low Carb", meals: "5 meals/week", cals: "350-450/meal", price: "$62.99/week" },
    { name: "Vegan", meals: "5 meals/week", cals: "400-500/meal", price: "$57.99/week" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Meal Plans</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p: { name: string; meals: string; cals: string; price: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${planGradients[i]} p-6 text-center`}>
              <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{p.meals}</p>
              <p className="text-xs text-gray-400 mt-1">{p.cals}</p>
              <div className="text-xl font-bold text-emerald-600 mt-4">{p.price}</div>
              <button className="mt-3 w-full px-4 py-2 rounded-xl text-sm font-medium text-white bg-emerald-400 hover:bg-emerald-500 transition-all">Choose Plan</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SubscriptionOptions({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.subscriptionOptions as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Choose Your Plan";
  const tiers = section?.tiers as Array<{ name: string; price: string; freq: string; badge: string; features: string[] }> ?? [
    { name: "Weekly", price: "$59.99", freq: "per week", badge: "Flexible", features: ["Pause anytime", "Choose meals weekly", "Free delivery"] },
    { name: "Monthly", price: "$219.99", freq: "per month", badge: "Popular", features: ["Save $20/month", "Priority support", "Free delivery", "Exclusive recipes"] },
    { name: "Quarterly", price: "$599.99", freq: "per quarter", badge: "Best Value", features: ["Save $60", "VIP support", "Free delivery", "Exclusive recipes", "Free shaker bottle"] },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Subscriptions</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {tiers.map((t: { name: string; price: string; freq: string; badge: string; features: string[] }, i: number) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="rounded-2xl border border-gray-200 p-6 text-center">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold mb-3">{t.badge}</span>
              <h3 className="text-xl font-bold text-gray-900">{t.name}</h3>
              <div className="mt-3">
                <span className="text-3xl font-bold text-emerald-500">{t.price}</span>
                <span className="text-sm text-gray-400 ml-1">{t.freq}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-left">
                {t.features.map((f: string) => (
                  <li key={f} className="text-sm text-gray-600 flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="mt-6 w-full px-4 py-3 rounded-xl text-sm font-medium text-white bg-emerald-400 hover:bg-emerald-500 transition-all">Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeeklyMenu({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.weeklyMenu as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "This Week's Menu Sample";
  const subtitle = section?.subtitle as string ?? "Our menu rotates weekly with 20+ options to choose from";
  const days = section?.days as Array<{ day: string; lunch: string; dinner: string }> ?? [
    { day: "Monday", lunch: "Grilled Chicken Salad", dinner: "Salmon with Quinoa" },
    { day: "Tuesday", lunch: "Turkey Lettuce Wraps", dinner: "Beef Stir Fry" },
    { day: "Wednesday", lunch: "Mediterranean Bowl", dinner: "Baked Cod with Veggies" },
    { day: "Thursday", lunch: "Chicken Buddha Bowl", dinner: "Turkey Meatballs" },
    { day: "Friday", lunch: "Tuna Poke Bowl", dinner: "Grilled Shrimp Skewers" },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Weekly Menu</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="max-w-2xl mx-auto">
          {days.map((m: { day: string; lunch: string; dinner: string }, i: number) => (
            <motion.div key={m.day} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
              <span className="text-sm font-semibold text-gray-900 w-24">{m.day}</span>
              <span className="text-sm text-gray-500 flex-1 text-center">{m.lunch}</span>
              <span className="text-sm text-gray-500 flex-1 text-center">{m.dinner}</span>
            </motion.div>
          ))}
          <div className="flex items-center justify-between py-3 text-xs text-gray-400 border-b border-gray-100">
            <span className="w-24" />
            <span className="flex-1 text-center font-medium">Lunch</span>
            <span className="flex-1 text-center font-medium">Dinner</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function NutritionInfo({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.nutritionInfo as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Built by Dietitians";
  const subtitle = section?.subtitle as string ?? "Every meal is crafted to meet nutritional benchmarks";
  const facts = section?.facts as Array<{ label: string; value: string; note: string }> ?? [
    { label: "Calories", value: "450-650", note: "per meal depending on plan" },
    { label: "Protein", value: "30-45g", note: "per serving" },
    { label: "Carbs", value: "25-50g", note: "varies by plan" },
    { label: "Fiber", value: "8-12g", note: "per meal" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Nutrition</span>
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 text-sm mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {facts.map((f: { label: string; value: string; note: string }, i: number) => (
            <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="text-center p-5 rounded-xl bg-emerald-50">
              <div className="text-2xl font-bold text-emerald-500">{f.value}</div>
              <p className="text-xs font-semibold text-gray-900 mt-1">{f.label}</p>
              <p className="text-[11px] text-gray-400 mt-1">{f.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MealPrep({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <BoldArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Plans", href: "#" },
            { label: "Subscriptions", href: "#" },
            { label: "Menu", href: "#" },
            { label: "Nutrition", href: "#" },
          ],
        },
        newsletter: {
          title: "Prep Tips & Updates",
          subtitle: "Weekly meal prep tips, new menu alerts, and nutrition advice.",
          placeholder: "Your email",
        },
        footer: {
          description: "Chef-prepared, dietitian-approved meals delivered weekly.",
          groups: [
            { title: "Plans", links: ["Balanced", "High Protein", "Low Carb", "Vegan"] },
            { title: "Learn", links: ["How It Works", "Nutrition", "FAQ", "Blog"] },
            { title: "Support", links: ["Contact", "Delivery", "Refer a Friend", "Gift Cards"] },
          ],
          socials: ["Instagram", "Facebook", "TikTok"],
          copyright: "© 2026 PrepPerfect. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <MealPlans category={category.slug} variantId={variant.id} />
      <SubscriptionOptions category={category.slug} variantId={variant.id} />
      <WeeklyMenu category={category.slug} variantId={variant.id} />
      <NutritionInfo category={category.slug} variantId={variant.id} />
    </BoldArchetype>
  );
}

registerTemplate("food-grocery", "meal-prep", MealPrep);
