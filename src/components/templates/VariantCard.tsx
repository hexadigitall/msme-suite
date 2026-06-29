import Link from "next/link";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

type Props = {
  category: TemplateCategory;
  variant: TemplateVariant;
  index: number;
};

const styleBgMap: Record<string, string> = {
  Minimal: "bg-gradient-to-br from-white/5 to-white/[0.02]",
  Bold: "bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/10",
  Classic: "bg-gradient-to-br from-amber-500/20 to-orange-500/10",
  Marketplace: "bg-gradient-to-br from-sky-500/20 to-indigo-500/10",
  Promotional: "bg-gradient-to-br from-rose-500/20 to-red-500/10",
  Editorial: "bg-gradient-to-br from-purple-500/20 to-pink-500/10",
  Urban: "bg-gradient-to-br from-gray-500/20 to-zinc-500/10",
  Luxury: "bg-gradient-to-br from-yellow-500/20 to-amber-500/10",
  Artisanal: "bg-gradient-to-br from-orange-500/20 to-rose-500/10",
  Modern: "bg-gradient-to-br from-rose-500/20 to-pink-500/10",
  Rustic: "bg-gradient-to-br from-amber-700/20 to-orange-800/10",
  Elegant: "bg-gradient-to-br from-zinc-500/20 to-stone-500/10",
  Casual: "bg-gradient-to-br from-emerald-500/20 to-teal-500/10",
  Energetic: "bg-gradient-to-br from-fuchsia-500/20 to-purple-500/10",
  Dynamic: "bg-gradient-to-br from-violet-500/20 to-purple-500/10",
  Cinematic: "bg-gradient-to-br from-zinc-500/20 to-slate-500/10",
  Playful: "bg-gradient-to-br from-pink-500/20 to-amber-500/10",
  "Tech-forward": "bg-gradient-to-br from-indigo-500/20 to-purple-500/10",
  Natural: "bg-gradient-to-br from-green-500/20 to-emerald-500/10",
  Luxurious: "bg-gradient-to-br from-purple-500/20 to-pink-500/10",
  Clinical: "bg-gradient-to-br from-cyan-500/20 to-blue-500/10",
  Warm: "bg-gradient-to-br from-rose-500/20 to-pink-500/10",
  Premium: "bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10",
  Academic: "bg-gradient-to-br from-slate-500/20 to-zinc-500/10",
  Community: "bg-gradient-to-br from-teal-500/20 to-emerald-500/10",
  Bright: "bg-gradient-to-br from-sky-500/20 to-blue-500/10",
  Technical: "bg-gradient-to-br from-emerald-500/20 to-teal-500/10",
  Global: "bg-gradient-to-br from-cyan-500/20 to-blue-500/10",
};

export default function VariantCard({ category, variant, index }: Props) {
  const bgClass = styleBgMap[variant.style] ?? "bg-gradient-to-br from-white/5 to-white/[0.02]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }}
    >
      <Link
        href={`/templates/${category.slug}/${variant.id}`}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-2xl glass glow-sm group-hover:glow transition-all duration-500">
          <div className={`aspect-[16/9] ${bgClass} relative overflow-hidden`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-24 h-24 rounded-[2rem] bg-gradient-to-br ${variant.gradient} opacity-20 rotate-12 group-hover:rotate-45 group-hover:scale-110 transition-all duration-700`} />
              <div className={`absolute w-16 h-16 rounded-2xl bg-gradient-to-br ${variant.gradient} opacity-10 -rotate-12 group-hover:rotate-12 transition-transform duration-700 -translate-x-8 translate-y-8`} />
              <div className={`absolute w-10 h-10 rounded-xl bg-gradient-to-br ${variant.gradient} opacity-[0.07] rotate-45 group-hover:rotate-[60deg] transition-transform duration-700 translate-x-12 -translate-y-8`} />
            </div>

            <div className="absolute top-4 left-4">
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-white/80"
                style={{ background: variant.color + "30" }}
              >
                {variant.style}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="glass rounded-xl p-3 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-white">{variant.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">{variant.tagline}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <svg className="w-3.5 h-3.5 text-white/40 group-hover:text-white/70 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06] group-hover:ring-white/[0.12] transition-all duration-500" />
          </div>

          <div className="p-5">
            <p className="text-sm text-white/40 leading-relaxed line-clamp-2">
              {variant.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {variant.features.map((f) => (
                <span
                  key={f}
                  className="px-2.5 py-1 text-[11px] text-white/40 rounded-full bg-white/[0.04] border border-white/[0.06]"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
