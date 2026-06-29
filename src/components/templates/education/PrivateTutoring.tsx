import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "One-on-One Learning";
  const headline = hero?.headline as string ?? "Personalized Academic Success";
  const [h1, ...hRest] = headline.split(" ");
  const h2 = hRest.join(" ");
  const description = hero?.description as string ?? "Expert tutors tailored to your learning style. Build confidence, improve grades, and achieve your goals.";
  const primaryCta = hero?.primaryCta as string ?? "Find Your Tutor";
  const secondaryCta = hero?.secondaryCta as string ?? "View Subjects";
  const features = (hero?.features as string[]) ?? ["50+ Expert Tutors", "1,000+ Students", "4.9★ Rating"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/30 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {h1}
              <br />
              <span className="text-rose-400">{h2}</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white bg-rose-400 hover:bg-rose-500 transition-all shadow-lg shadow-rose-400/25">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-rose-500 border border-rose-200 hover:border-rose-300 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-rose-200 via-pink-100 to-rose-300 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-white/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-rose-700 font-semibold text-sm">Individual Attention</p>
                  <p className="text-rose-500 text-xs mt-1">Customized learning plans</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-white shadow-lg border border-rose-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-rose-500">4.9</div>
                  <div className="text-[10px] text-rose-300">\u2605\u2605\u2605\u2605\u2605</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SubjectListing({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const subjectListing = content?.subjectListing as Record<string, unknown> | undefined;
  const heading = subjectListing?.heading as string ?? "Everything We Teach";
  const subtitle = subjectListing?.subtitle as string ?? "From core academics to exam preparation";
  const subjects = (subjectListing?.items as Array<{ name: string; desc: string; icon: string }>) ?? [
    { name: "Mathematics", desc: "Algebra, calculus, geometry & statistics", icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
    { name: "English & Literature", desc: "Reading comprehension, writing & analysis", icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" },
    { name: "Science", desc: "Biology, chemistry & physics lab support", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
    { name: "Foreign Languages", desc: "Spanish, French, Mandarin & more", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    { name: "History & Geography", desc: "World history, civics & map skills", icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" },
    { name: "Exam Prep", desc: "SAT, ACT, GCSE & entrance exams", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Subjects</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {subjects.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 hover:border-rose-200 transition-colors">
              <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-sm text-gray-500">{s.desc}</p>
              <a href="#" className="mt-3 inline-block text-xs font-medium text-rose-500 hover:text-rose-600">Learn More &rarr;</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentTestimonials({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const studentTestimonials = content?.studentTestimonials as Record<string, unknown> | undefined;
  const heading = studentTestimonials?.heading as string ?? "Success Stories";
  const subtitle = studentTestimonials?.subtitle as string ?? "Hear from our students and their families";
  const testimonials = (studentTestimonials?.items as Array<{ name: string; parent: string; text: string }>) ?? [
    { name: "Sarah M.", parent: "Parent of high school student", text: "My daughter's math grade went from a C to an A- in just two months. The tutor was patient, knowledgeable, and truly invested in her success." },
    { name: "James K.", parent: "College prep student", text: "The SAT prep course was incredible. I improved my score by 240 points and got into my dream school. The strategies were game-changing." },
    { name: "Lisa T.", parent: "Parent of middle schooler", text: "Our son actually looks forward to tutoring sessions. His confidence has grown tremendously, and his teachers have noticed the difference." },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-8 rounded-3xl bg-white border border-rose-100 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">\u201c{t.text}\u201d</p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-rose-500">{t.parent}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const scheduleTags = ["All", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];

function ScheduleBooking({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const scheduleBooking = content?.scheduleBooking as Record<string, unknown> | undefined;
  const heading = scheduleBooking?.heading as string ?? "Book Your Session";
  const subtitle = scheduleBooking?.subtitle as string ?? "Find a time that works for you";
  const [activeDay, setActiveDay] = useState("Mon");
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Schedule</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-rose-500 hover:text-rose-600 transition-colors">View Full Calendar &rarr;</a>
        </motion.div>
        <div className="flex flex-wrap gap-2 mb-8">
          {scheduleTags.map((d) => (
            <button key={d} onClick={() => d !== "All" && setActiveDay(d)} className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${activeDay === d || (d === "All" && activeDay === "All") ? "bg-rose-400 text-white" : "bg-gray-100 text-gray-500 hover:bg-rose-50"}`}>{d}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {timeSlots.map((t, i) => (
            <motion.button key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.03 }} whileHover={{ scale: 1.02 }} className="px-3 py-2.5 rounded-lg bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 text-xs font-medium text-rose-700 hover:border-rose-300 hover:bg-rose-100 transition-all">
              {t}
            </motion.button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">Click a time slot to book &mdash; 60-minute sessions</p>
      </div>
    </section>
  );
}

function PricingPlans({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const pricingPlans = content?.pricingPlans as Record<string, unknown> | undefined;
  const heading = pricingPlans?.heading as string ?? "Simple, Transparent Pricing";
  const subtitle = pricingPlans?.subtitle as string ?? "No hidden fees — pay only for what you need";
  const plans = (pricingPlans?.plans as Array<{ name: string; price: string; per: string; desc: string; features: string[]; popular?: boolean }>) ?? [
    { name: "Starter", price: "$29", per: "per hour", desc: "Perfect for occasional homework help", features: ["One subject", "Weekly scheduling", "Email support", "Free assessment"] },
    { name: "Standard", price: "$49", per: "per hour", desc: "Most popular for regular tutoring", features: ["Up to 3 subjects", "Flexible scheduling", "Priority support", "Progress reports", "Homework help"], popular: true },
    { name: "Premium", price: "$79", per: "per hour", desc: "For comprehensive academic support", features: ["Unlimited subjects", "Daily availability", "Dedicated tutor", "Exam prep included", "College counseling", "24/7 messaging"] },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-400 font-semibold mb-2 block">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} className={`relative p-8 rounded-2xl border ${p.popular ? "bg-white border-rose-200 shadow-lg shadow-rose-200/50" : "bg-white border-gray-100"} transition-all`}>
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-rose-400 text-white text-[11px] font-semibold tracking-wide">Most Popular</span>}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{p.price}</span>
                <span className="text-gray-400 text-sm ml-1">{p.per}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${p.popular ? "text-white bg-rose-400 hover:bg-rose-500 shadow-lg shadow-rose-400/25" : "text-rose-500 bg-rose-50 hover:bg-rose-100"}`}>Get Started</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PrivateTutoring({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Subjects", href: "#" },
            { label: "Testimonials", href: "#" },
            { label: "Schedule", href: "#" },
            { label: "Pricing", href: "#" },
          ],
          cta: { label: "Book a Session", href: "#" },
        },
        newsletter: {
          title: "Get Learning Tips & Resources",
          subtitle: "Weekly study tips, subject guides, and exclusive tutoring offers delivered to your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Personalized tutoring that builds confidence and delivers results.",
          groups: [
            { title: "Subjects", links: ["Mathematics", "English", "Science", "Languages", "Exam Prep"] },
            { title: "Resources", links: ["Learning Tips", "Study Guides", "Blog", "FAQs"] },
            { title: "Contact", links: ["(555) 234-5678", "hello@privatetutor.com", "456 Learning Ave", "Mon\u2013Sun 8am\u20138pm"] },
          ],
          socials: ["Instagram", "Facebook", "TikTok"],
          copyright: "\u00a9 2026 PrivateTutor. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <SubjectListing category={category.slug} variantId={variant.id} />
      <StudentTestimonials category={category.slug} variantId={variant.id} />
      <ScheduleBooking category={category.slug} variantId={variant.id} />
      <PricingPlans category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("education", "tutor", PrivateTutoring);
