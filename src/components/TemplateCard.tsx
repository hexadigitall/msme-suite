import { motion } from "framer-motion";

type Props = {
  title: string;
  description: string;
  image: string;
  gradient: string;
  index: number;
};

export default function TemplateCard({ title, description, image, gradient, index }: Props) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] as const }}
      whileHover={{ y: -8 }}
      className="group relative block"
    >
      <div className="relative overflow-hidden rounded-2xl glass glow-sm">
        <div className="aspect-[4/3] relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${gradient} opacity-30 rotate-12 group-hover:rotate-45 transition-transform duration-700`} />
            <div className={`absolute w-24 h-24 rounded-xl bg-gradient-to-br ${gradient} opacity-20 -rotate-12 group-hover:rotate-12 transition-transform duration-700 -translate-x-8 translate-y-8`} />
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
          <p className="text-sm text-white/40 leading-relaxed">{description}</p>
        </div>
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06] group-hover:ring-white/[0.12] transition-all duration-500" />
      </div>
    </motion.a>
  );
}
