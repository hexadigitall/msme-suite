import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Open Access · Affordable Excellence";
  const headlineFirst = hero?.headlineFirst as string ?? "Your Future";
  const headlineSecond = hero?.headlineSecond as string ?? "Starts Here";
  const description = hero?.description as string ?? "Affordable, accessible, and dedicated to your success. Whether you're starting college, changing careers, or learning for life — we're here for you.";
  const primaryCta = hero?.primaryCta as string ?? "Explore Programs";
  const secondaryCta = hero?.secondaryCta as string ?? "Financial Aid";
  const features = hero?.features as string[] ?? ["15K Students", "90+ Programs", "82% Transfer Rate"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-200/30 via-teal-100/20 to-transparent" />
      <div className="absolute top-36 right-24 w-20 h-20 rounded-full bg-emerald-200/20 animate-pulse" />
      <div className="absolute bottom-24 left-20 w-16 h-16 rounded-full bg-teal-200/20 animate-pulse" style={{ animationDelay: "1.2s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-emerald-700 bg-emerald-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500">{headlineSecond}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-emerald-500/25 bg-emerald-400 hover:bg-emerald-500">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-emerald-600 border border-emerald-200 hover:border-emerald-300 transition-all">
                {secondaryCta}
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string) => (
                <span key={t} className="text-xs text-gray-400 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-emerald-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">🎓</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-teal-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">💪</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-200 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200 via-teal-100 to-emerald-300 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-emerald-300 via-teal-200 to-emerald-400 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌟</div>
                  <p className="text-emerald-900 font-medium text-sm">You Belong Here</p>
                  <p className="text-emerald-700 text-xs mt-1">15,000 students and counting</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProgramPathways({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.programPathways as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Find Your Path";
  const subtitle = section?.subtitle as string ?? "90+ programs designed for transfer, career readiness, and personal growth";
  const cta = section?.cta as string ?? "All Programs →";
  const pathways = section?.pathways as Array<{ name: string; desc: string }> ?? [
    { name: "Associate of Arts", desc: "Transfer-ready liberal arts foundation for university" },
    { name: "Associate of Science", desc: "STEM foundation for engineering, health, and tech" },
    { name: "Vocational & Technical", desc: "Hands-on training in skilled trades and technology" },
    { name: "Nursing & Health", desc: "RN, LPN, and allied health certification programs" },
    { name: "Business & IT", desc: "Accounting, administration, and information systems" },
    { name: "Liberal Arts & Humanities", desc: "Social sciences, communication, and education" },
    { name: "Culinary & Hospitality", desc: "Culinary arts, hotel management, and tourism" },
    { name: "Public Safety", desc: "Criminal justice, fire science, and emergency response" },
    { name: "Early Childhood Ed", desc: "Child development, preschool, and daycare certification" },
  ];
  const icons = ["📖", "🔬", "🔧", "🏥", "💼", "🎭", "🍳", "🚒", "🧸"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Program Pathways</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {pathways.map((p: { name: string; desc: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{p.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentSupport({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.studentSupport as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "You're Not Alone";
  const subtitle = section?.subtitle as string ?? "Comprehensive support services to help you succeed in college and beyond";
  const services = section?.services as Array<{ title: string; desc: string }> ?? [
    { title: "Academic Advising", desc: "One-on-one guidance for course selection and degree planning." },
    { title: "Tutoring Center", desc: "Free peer tutoring in math, writing, science, and more." },
    { title: "Career Services", desc: "Resume building, job placement, and internship connections." },
    { title: "Financial Aid", desc: "Grants, scholarships, and work-study opportunities for all." },
    { title: "Counseling & Wellness", desc: "Mental health support, stress management, and crisis services." },
    { title: "Disability Services", desc: "Accessible learning accommodations and assistive technology." },
    { title: "Childcare Center", desc: "On-campus childcare for student parents at low cost." },
    { title: "Veterans Services", desc: "Dedicated support for military veterans and their families." },
  ];
  const icons = ["📋", "📚", "💼", "💰", "💚", "♿", "👶", "🎖️"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Student Support</span>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h2>
          <p className="text-gray-500 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s: { title: string; desc: string }, i: number) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl mb-3 block">{icons[i]}</span>
              <h3 className="text-sm font-semibold text-gray-900">{s.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransferGuidance({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.transferGuidance as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Seamless Transfers";
  const description = section?.description as string ?? "82% of our students transfer successfully to four-year universities. Our articulation agreements make the path clear and affordable.";
  const cta = section?.cta as string ?? "Transfer Resources";
  const steps = section?.steps as Array<{ step: string; title: string; desc: string }> ?? [
    { step: "01", title: "Plan Early", desc: "Meet with an advisor to align coursework with transfer requirements." },
    { step: "02", title: "Articulation Agreements", desc: "We have guaranteed transfer pathways to 40+ four-year institutions." },
    { step: "03", title: "Complete Your AA/AS", desc: "Earn your associate degree with a GPA that meets transfer thresholds." },
    { step: "04", title: "Apply & Transition", desc: "We help with applications, scholarships, and campus transfer." },
  ];
  const partnerTitle = section?.partnerTitle as string ?? "Partner Universities";
  const partnerCount = section?.partnerCount as string ?? "40+ guaranteed transfer pathways";
  const universities = section?.universities as Array<{ name: string }> ?? [
    { name: "State University" }, { name: "City College" }, { name: "Tech Institute" }, { name: "Liberal Arts U" },
  ];
  const uniIcons = ["🏛️", "🏫", "⚙️", "📖"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Transfer Guidance</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-5">
              {steps.map((s: { step: string; title: string; desc: string }, i: number) => (
                <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08, ease }} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">{s.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{s.title}</h3>
                    <p className="text-xs text-gray-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-emerald-500/25 bg-emerald-400 hover:bg-emerald-500">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease }}>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-200 p-8 flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">{partnerTitle}</h3>
              <div className="grid grid-cols-2 gap-4 w-full">
                {universities.map((u: { name: string }, i: number) => (
                  <div key={u.name} className="p-4 rounded-xl bg-white/80 backdrop-blur text-center shadow-sm">
                    <span className="text-3xl block mb-2">{uniIcons[i]}</span>
                    <span className="text-xs font-medium text-gray-700">{u.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-6">{partnerCount}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContinuingEdCatalog({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.continuingEdCatalog as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Learn for Life";
  const subtitle = section?.subtitle as string ?? "Career advancement courses, certificates, and personal enrichment";
  const cta = section?.cta as string ?? "Full Catalog →";
  const courses = section?.courses as Array<{ name: string; format: string; price: string }> ?? [
    { name: "Digital Marketing Essentials", format: "Online · 8 weeks", price: "$299" },
    { name: "Project Management Professional", format: "Hybrid · 12 weeks", price: "$449" },
    { name: "Web Development Bootcamp", format: "Online · 16 weeks", price: "$599" },
    { name: "Medical Billing & Coding", format: "Online · 10 weeks", price: "$399" },
    { name: "Spanish for Professionals", format: "In-person · 6 weeks", price: "$199" },
    { name: "Graphic Design Certificate", format: "Online · 8 weeks", price: "$349" },
    { name: "Small Business Management", format: "Hybrid · 10 weeks", price: "$299" },
    { name: "ESL Advanced", format: "In-person · 12 weeks", price: "$149" },
  ];
  const icons = ["📱", "📊", "💻", "📋", "🌎", "🎨", "🏪", "🗣️"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-500 mb-2 block">Continuing Education</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {courses.map((c: { name: string; format: string; price: string }, i: number) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl mb-3 block">{icons[i]}</span>
              <h3 className="text-sm font-semibold text-gray-900 leading-snug">{c.name}</h3>
              <p className="text-[11px] text-gray-500 mt-1">{c.format}</p>
              <p className="text-xs font-semibold text-emerald-600 mt-2">{c.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CommunityCollege({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Programs", href: "#" },
            { label: "Support", href: "#" },
            { label: "Transfer", href: "#" },
            { label: "Continuing Ed", href: "#" },
          ],
          cta: { label: "Get Started", href: "#" },
        },
        newsletter: {
          title: "The Valley Voice",
          subtitle: "Weekly updates on programs, events, deadlines, and student success stories.",
          placeholder: "Your email",
        },
        footer: {
          description: "Open door, open mind. Affordable education for everyone since 1965.",
          groups: [
            { title: "Programs", links: ["Associate Degrees", "Vocational", "Certificates", "Continuing Ed"] },
            { title: "Support", links: ["Advising", "Tutoring", "Career Services", "Financial Aid"] },
            { title: "Info", links: ["Transfer", "Tuition", "Calendar", "Contact"] },
          ],
          socials: ["Facebook", "Instagram", "Twitter"],
          copyright: "© 2026 Valley Community College. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <ProgramPathways category={category.slug} variantId={variant.id} />
      <StudentSupport category={category.slug} variantId={variant.id} />
      <TransferGuidance category={category.slug} variantId={variant.id} />
      <ContinuingEdCatalog category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("university", "community-college", CommunityCollege);
