import { motion } from "framer-motion";
import Reveal from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "Free setup",
    monthly: "$9",
    description: "Perfect for getting your business online with a professional presence.",
    features: ["Custom domain included", "Mobile responsive design", "Basic analytics", "Email support", "SSL certificate"],
    featured: false,
  },
  {
    name: "Business",
    price: "Free setup",
    monthly: "$29",
    description: "Everything you need to grow your business and reach more customers.",
    features: ["Everything in Starter", "E-commerce integration", "Advanced analytics", "SEO tools", "Priority support", "Custom forms"],
    featured: true,
  },
  {
    name: "Pro",
    price: "Free setup",
    monthly: "$79",
    description: "Maximum power for established businesses with advanced needs.",
    features: ["Everything in Business", "Multi-language support", "Custom integrations", "Dedicated account manager", "API access", "White-label option"],
    featured: false,
  },
];

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-4">
              Pricing
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Simple, transparent{" "}
              <span className="text-gradient">pricing</span>
            </h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">
              Free website setup. Pick a plan that fits your business. Upgrade anytime.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] as const }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-8 ${
                plan.featured
                  ? "bg-gradient-to-b from-indigo-500/10 to-cyan-500/5 border border-indigo-500/20 shadow-lg shadow-indigo-500/10"
                  : "glass"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-white/40 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{plan.monthly}</span>
                  <span className="text-sm text-white/40">/month</span>
                </div>
                <p className="text-xs text-emerald-400/80 mt-1">{plan.price}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-white/60">
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center w-full py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  plan.featured
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-400 hover:to-cyan-400 shadow-lg shadow-indigo-500/25"
                    : "glass glass-hover text-white/80"
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
