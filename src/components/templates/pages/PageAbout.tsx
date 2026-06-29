import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";

const ease = [0.25, 0.1, 0.25, 1] as const;

const teamMembers = [
  { name: "Alex Morgan", role: "Founder & CEO", bio: "15+ years of industry experience building customer-centric businesses." },
  { name: "Sam Rivera", role: "Head of Operations", bio: "Ensuring every client receives white-glove service from start to finish." },
  { name: "Jordan Lee", role: "Creative Director", bio: "Award-winning designer with a passion for brand storytelling." },
  { name: "Taylor Kim", role: "Customer Experience", bio: "Dedicated to making every interaction memorable and meaningful." },
];

export default function PageAbout({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  const c = variant.color;
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c}11, white, ${c}08)` }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: c }}>About Us</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mt-4 mb-6">
              Our Story
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              {category.name} was founded with a simple mission: deliver exceptional {category.name.toLowerCase()} experiences
              that make a difference. What started as a small operation has grown into a trusted name, serving hundreds of
              satisfied clients who return not just for our offerings, but for the care and attention we put into every interaction.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                We believe in putting people first. Every decision we make is guided by our commitment to quality, transparency,
                and genuine care for our community. Our team works tirelessly to ensure that every experience with us exceeds expectations.
              </p>
              <p className="text-gray-500 leading-relaxed">
                From our carefully curated offerings to our responsive support, we strive to set the standard for what
                a {category.name.toLowerCase()} should be.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="grid grid-cols-2 gap-4"
            >
              {["Quality First", "Community Driven", "Sustainable Growth", "Continuous Innovation"].map((value) => (
                <div key={value} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: `${c}20` }}>
                    <svg className="w-5 h-5" style={{ color: c }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{value}</h3>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Meet the Team</h2>
            <p className="text-gray-500 max-w-lg mx-auto">The people behind everything we do.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
                className="text-center"
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-100 flex items-center justify-center">
                  <span className="text-2xl font-bold" style={{ color: c }}>{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-xs font-medium mt-1 mb-2" style={{ color: c }}>{member.role}</p>
                <p className="text-xs text-gray-400 leading-relaxed max-w-[200px] mx-auto">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
