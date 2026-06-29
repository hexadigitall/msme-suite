import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import { getContent } from "~/data/content";
import ClassicArchetype from "~/components/templates/archetypes/Classic";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = (content?.hero as {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  }) ?? {
    badge: "Where Compassion Meets Care",
    headline: "Care That Feels Like Family",
    description: "Gentle, compassionate healthcare for every member of your family. We take the time to listen.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Virtual Tour",
  };
  const words = hero.headline.split(" ");
  const h1 = words.slice(0, 2).join(" ") || "Care That";
  const h2 = words.slice(2, 4).join(" ") || "Feels Like";
  const h3 = words.slice(4).join(" ") || "Family";
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-rose-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-medium tracking-wide mb-6">{hero.badge}</span>
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 tracking-tight leading-[0.95] mb-4">
              {h1}
              <br />
              <span className="text-rose-400 font-normal italic">{h2}</span>
              <br />
              {h3}
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{hero.description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-rose-400 hover:bg-rose-500 transition-all shadow-lg shadow-rose-400/25">{hero.primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-rose-500 border border-rose-200 hover:border-rose-300 transition-all">{hero.secondaryCta}</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[5/6] max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-rose-200 via-pink-100 to-rose-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-rose-700 font-medium text-sm">Family-Focused Care</p>
                  <p className="text-rose-500 text-xs mt-1">Pediatric & adult services</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceIcons: Record<string, string> = {
  "Pediatric Care": "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "Family Medicine": "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  "Wellness Checks": "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  "Counseling": "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
};

function ServicesSection({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const services = (content?.services as {
    heading: string;
    subtitle: string;
    services: { name: string; desc: string }[];
  }) ?? {
    heading: "Compassionate Care for Every Stage",
    subtitle: "Gentle, personalized healthcare services",
    services: [
      { name: "Pediatric Care", desc: "Gentle, specialized care for children from infancy through adolescence" },
      { name: "Family Medicine", desc: "Comprehensive primary care for patients of all ages" },
      { name: "Wellness Checks", desc: "Annual physicals, immunizations, and preventive screenings" },
      { name: "Counseling", desc: "Mental health support in a safe, welcoming environment" },
    ],
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{services.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{services.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.services.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className="p-6 rounded-3xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100">
              <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={serviceIcons[s.name] ?? serviceIcons["Pediatric Care"]} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const testimonials = (content?.testimonials as {
    heading: string;
    items: { name: string; role: string; text: string }[];
  }) ?? {
    heading: "What Our Families Say",
    items: [
      { name: "Amanda R.", role: "Parent of two", text: "Dr. Chen made my daughter feel so comfortable during her checkup. The whole team is incredibly patient and kind." },
      { name: "David L.", role: "Patient", text: "I've never felt so heard by a healthcare provider. They took the time to understand my concerns and explain everything." },
      { name: "Martha K.", role: "Senior patient", text: "The warm atmosphere immediately put me at ease. It doesn't feel like a clinic — it feels like a place that truly cares." },
    ],
  };
  return (
    <section className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Kind Words</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{testimonials.heading}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.items.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-8 rounded-3xl bg-white border border-rose-100 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">"{t.text}"</p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-rose-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VirtualTour({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const virtualTour = (content?.virtualTour as {
    heading: string;
    description: string;
    items: string[];
    cta: string;
  }) ?? {
    heading: "A Space Designed for Comfort",
    description: "From our cozy waiting room to our state-of-the-art treatment rooms, every detail is designed to put you at ease.",
    items: ["Kid-friendly play area with toys and books", "Private, quiet consultation rooms", "Warm lighting and calming colors throughout", "Accessible entrances and facilities"],
    cta: "Start Virtual Tour",
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Take a Look Around</span>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">{virtualTour.heading}</h2>
            <p className="text-gray-500 leading-relaxed mb-6">{virtualTour.description}</p>
            <ul className="space-y-4 mb-8">
              {virtualTour.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <svg className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-rose-400 hover:bg-rose-500 transition-all shadow-lg shadow-rose-400/25">{virtualTour.cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 border border-rose-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/80 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Virtual Tour</p>
                <p className="text-gray-400 text-sm mt-1">Explore our facility</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function KidsCorner({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const kidsCorner = (content?.kidsCorner as {
    heading: string;
    subtitle: string;
    items: { emoji: string; label: string }[];
  }) ?? {
    heading: "Kid-Friendly Resources",
    subtitle: "Making healthcare fun and less scary",
    items: [
      { emoji: "🩺", label: "Meet the Doctors" },
      { emoji: "🦷", label: "Dental Health" },
      { emoji: "🥦", label: "Healthy Eating" },
      { emoji: "🏃", label: "Stay Active" },
      { emoji: "😴", label: "Sleep Tips" },
      { emoji: "🧸", label: "Comfort Corner" },
    ],
  };
  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Just for Kids</span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">{kidsCorner.heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{kidsCorner.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {kidsCorner.items.map((item, i) => (
            <motion.a key={item.label} href="#" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-white border border-rose-100 hover:border-rose-200 transition-colors">
              <span className="text-3xl">{item.emoji}</span>
              <span className="text-xs font-medium text-gray-600 text-center">{item.label}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WarmCare({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Home", href: "#" },
            { label: "Services", href: "#" },
            { label: "Testimonials", href: "#" },
            { label: "Tour", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Schedule a Visit", href: "#" },
        },
        newsletter: {
          title: "Join Our Care Circle",
          subtitle: "Receive parenting tips, health reminders, and family wellness resources.",
          placeholder: "Your email",
        },
        footer: {
          description: "Compassionate healthcare for the whole family.",
          groups: [
            { title: "Services", links: ["Pediatric Care", "Family Medicine", "Wellness Checks", "Counseling"] },
            { title: "Families", links: ["New Patients", "Insurance", "Virtual Tour", "Kid's Corner"] },
            { title: "Contact", links: ["(555) 234-5678", "hello@warmcare.com", "456 Comfort Ln, Suite 200", "Mon–Fri 8am–7pm"] },
          ],
          socials: ["Instagram", "Facebook", "Pinterest"],
          copyright: "© 2026 WarmCare. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ServicesSection category={category.slug} variantId={variant.id} />
      <Testimonials category={category.slug} variantId={variant.id} />
      <VirtualTour category={category.slug} variantId={variant.id} />
      <KidsCorner category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("healthcare", "warm-care", WarmCare);
