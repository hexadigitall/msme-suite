import { motion } from "framer-motion";
import { type TemplateCategory } from "~/data/templates";
import TemplateLayout from "./TemplateLayout";

type Props = {
  category: TemplateCategory;
};

export default function TemplatePreview({ category }: Props) {
  return (
    <TemplateLayout title={category.name} icon={category.icon}>
      <section className="relative pt-20 pb-32">
        <div className={`absolute inset-0 bg-gradient-to-b ${category.bgGradient}`} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
            >
              <span className="text-5xl mb-6 block">{category.icon}</span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-4">
                {category.name}
              </h1>
              <p className="text-base text-white/30 max-w-lg leading-relaxed mb-8">
                {category.description}
              </p>
              <p className="text-sm text-white/20">
                {category.variants.length} template variants available
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient}`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4 p-8 w-full">
                    {category.variants.slice(0, 5).map((v, i) => (
                      <motion.div
                        key={v.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                        className={`aspect-[3/4] rounded-xl glass flex items-center justify-center p-3 text-center ${
                          i === 0 ? "col-span-2 row-span-2" : ""
                        }`}
                      >
                        <div>
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${v.gradient} opacity-30 mx-auto mb-2`} />
                          <span className="text-[11px] text-white/40 block leading-tight">{v.name}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </TemplateLayout>
  );
}
