import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

const ease = [0.25, 0.1, 0.25, 1] as const;

const posts = [
  { title: "5 Tips for Getting the Most Out of Your Experience", date: "Jun 15, 2026", readTime: "5 min", excerpt: "Practical advice to help you maximize value and achieve your goals with our services." },
  { title: "Behind the Scenes: A Day in the Life of Our Team", date: "Jun 8, 2026", readTime: "4 min", excerpt: "Ever wondered what goes on behind closed doors? Follow our team through a typical day." },
  { title: "Industry Trends to Watch in 2026", date: "Jun 1, 2026", readTime: "7 min", excerpt: "Stay ahead of the curve with our analysis of emerging trends shaping the industry this year." },
  { title: "Customer Success Story: How We Helped a Client Thrive", date: "May 20, 2026", readTime: "6 min", excerpt: "A deep dive into one of our most rewarding client partnerships and the results we achieved together." },
  { title: "Announcing Our New Service Line", date: "May 10, 2026", readTime: "3 min", excerpt: "We are excited to launch a new suite of services designed to better serve our growing community." },
  { title: "Our Commitment to Sustainability", date: "Apr 25, 2026", readTime: "4 min", excerpt: "Learn about the steps we are taking to reduce our environmental impact and build a better future." },
];

export default function PageBlog({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  const c = variant.color;
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}11, white, ${c}08)` }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: c }}>Insights</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mt-4 mb-6">Blog</h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Stories, tips, and updates from our team. Stay informed with the latest news and insights.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-2xl bg-gray-100 mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br" style={{ background: `linear-gradient(135deg, ${c}20, ${c}40)` }} />
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                  <span>{post.date}</span>
                  <span className="w-px h-3 bg-gray-200" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:opacity-70 transition-opacity mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{post.excerpt}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
