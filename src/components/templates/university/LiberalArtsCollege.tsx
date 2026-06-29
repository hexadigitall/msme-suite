import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import ClassicArchetype from "~/components/templates/archetypes/Classic";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Liberal Arts · Est. 1834";
  const headlineFirst = hero?.headlineFirst as string ?? "Think Critically,";
  const headlineSecond = hero?.headlineSecond as string ?? "Live Intentionally";
  const description = hero?.description as string ?? "A rigorous liberal arts education that cultivates curiosity, creativity, and moral courage. Where great minds find their voice.";
  const primaryCta = hero?.primaryCta as string ?? "Schedule a Visit";
  const secondaryCta = hero?.secondaryCta as string ?? "Request Info";
  const features = hero?.features as string[] ?? ["Top 5% Liberal Arts", "40+ Majors", "12:1 Ratio"];
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-indigo-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-200/30 via-purple-100/20 to-transparent" />
      <div className="absolute top-32 right-20 w-24 h-24 rounded-full bg-indigo-200/20 animate-pulse" />
      <div className="absolute bottom-40 left-20 w-16 h-16 rounded-full bg-purple-200/20 animate-pulse" style={{ animationDelay: "1.5s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-indigo-700 bg-indigo-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">{headlineSecond}</span>
            </h1>
            <p className="text-base text-gray-500 max-w-sm leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25 bg-indigo-500 hover:bg-indigo-600">
                {primaryCta}
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-indigo-600 border border-indigo-200 hover:border-indigo-300 transition-all">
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
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-indigo-200/60 rotate-12 flex items-center justify-center">
                <span className="text-3xl">📖</span>
              </div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl bg-purple-200/60 -rotate-6 flex items-center justify-center">
                <span className="text-2xl">🎭</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-purple-50 to-indigo-200 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-indigo-200 via-purple-100 to-indigo-300 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-indigo-300 via-purple-200 to-indigo-400 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏛️</div>
                  <p className="text-indigo-900 font-medium text-sm">Tradition of Excellence</p>
                  <p className="text-indigo-700 text-xs mt-1">Since 1834</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Departments({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.departments as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Explore Our Disciplines";
  const subtitle = section?.subtitle as string ?? "40+ majors and programs across the humanities, sciences, and arts";
  const cta = section?.cta as string ?? "All Departments →";
  const items = section?.items as Array<{ name: string; desc: string }> ?? [
    { name: "Philosophy", desc: "Ethics, logic, and the history of ideas" },
    { name: "Literature", desc: "World literature, creative writing, criticism" },
    { name: "History", desc: "Global and American history, historical methods" },
    { name: "Political Science", desc: "Governance, political theory, public policy" },
    { name: "Mathematics", desc: "Pure and applied math, statistics, logic" },
    { name: "Studio Arts", desc: "Painting, sculpture, photography, design" },
    { name: "Biology", desc: "Molecular biology, ecology, neuroscience" },
    { name: "Economics", desc: "Microeconomics, macroeconomics, econometrics" },
    { name: "Music", desc: "Performance, theory, composition, musicology" },
  ];
  const icons = ["🧠", "📝", "📜", "⚖️", "📐", "🎨", "🧬", "📊", "🎵"];
  const gradients = [
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50",
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Academic Departments</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((d: { name: string; desc: string }, i: number) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{d.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdmissionsProcess({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.admissionsProcess as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Your Path to Meridian";
  const description = section?.description as string ?? "We seek students who are curious, motivated, and ready to engage deeply with the world of ideas.";
  const cta = section?.cta as string ?? "Start Your Application";
  const steps = section?.steps as Array<{ step: string; title: string; desc: string }> ?? [
    { step: "01", title: "Inquiry & Research", desc: "Complete our inquiry form and attend an information session." },
    { step: "02", title: "Campus Visit", desc: "Tour our historic campus, sit in on a class, and meet faculty." },
    { step: "03", title: "Application", desc: "Submit your application, transcripts, essays, and recommendations." },
    { step: "04", title: "Financial Aid", desc: "Apply for need-based aid and merit scholarships." },
    { step: "05", title: "Admission Decision", desc: "Receive your decision and join us for Admitted Students Day." },
  ];
  const visualTitle = section?.visualTitle as string ?? "Apply for Fall 2026";
  const visualSubtitle = section?.visualSubtitle as string ?? "Early decision deadline: November 1";
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Admissions Portal</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{description}</p>
            <div className="space-y-6">
              {steps.map((s: { step: string; title: string; desc: string }, i: number) => (
                <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08, ease }} className="flex items-start gap-4">
                  <span className="text-lg font-bold text-indigo-300 w-8 shrink-0">{s.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{s.title}</h3>
                    <p className="text-xs text-gray-500">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25 bg-indigo-500 hover:bg-indigo-600">
              {cta}
            </a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease }} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-indigo-100 via-purple-50 to-indigo-200 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-3 block">📋</span>
                <p className="text-indigo-800 font-semibold">{visualTitle}</p>
                <p className="text-indigo-600 text-sm mt-1">{visualSubtitle}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CampusTour({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.campusTour as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Explore Meridian";
  const subtitle = section?.subtitle as string ?? "A stunning 200-acre campus where tradition meets modernity";
  const cta = section?.cta as string ?? "Virtual Tour →";
  const spots = section?.spots as Array<{ name: string; desc: string }> ?? [
    { name: "The Quad", desc: "Historic green at the heart of campus" },
    { name: "Browning Library", desc: "Over 500,000 volumes and rare collections" },
    { name: "Walsh Chapel", desc: "Iconic Gothic chapel for concerts and ceremonies" },
    { name: "Science Center", desc: "State-of-the-art labs and observatory" },
    { name: "Performing Arts Center", desc: "800-seat theater and rehearsal studios" },
    { name: "Dining Commons", desc: "Farm-to-table dining with global cuisine" },
  ];
  const icons = ["🌳", "📚", "⛪", "🔭", "🎭", "🍽️"];
  const gradients = [
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
    "from-indigo-100 to-purple-50", "from-purple-100 to-indigo-50",
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Campus Tour</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {spots.map((s: { name: string; desc: string }, i: number) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
              <span className="text-3xl mb-3 block">{icons[i]}</span>
              <h3 className="text-base font-semibold text-gray-900">{s.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FacultySpotlight({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.facultySpotlight as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Meet Our Faculty";
  const subtitle = section?.subtitle as string ?? "Nobel laureates, Guggenheim fellows, and devoted teachers";
  const cta = section?.cta as string ?? "Full Directory →";
  const faculty = section?.faculty as Array<{ name: string; title: string; focus: string }> ?? [
    { name: "Dr. Catherine Reeves", title: "Professor of Philosophy", focus: "Ethics, Existentialism" },
    { name: "Prof. James Adebayo", title: "Associate Professor of History", focus: "African Diaspora Studies" },
    { name: "Dr. Yuki Tanaka", title: "Professor of Mathematics", focus: "Number Theory, Cryptography" },
    { name: "Prof. Maria Santos", title: "Professor of Studio Arts", focus: "Sculpture, Public Art" },
    { name: "Dr. Robert Chen", title: "Associate Professor of Biology", focus: "Neuroscience, Genetics" },
    { name: "Prof. Amara Okafor", title: "Professor of Music", focus: "Composition, Ethnomusicology" },
  ];
  const icons = ["🧠", "📜", "📐", "🎨", "🧬", "🎵"];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 mb-2 block">Faculty Directory</span>
            <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">{cta}</a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {faculty.map((f: { name: string; title: string; focus: string }, i: number) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="group cursor-pointer p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center mb-4">
                <span className="text-2xl">{icons[i]}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{f.name}</h3>
              <p className="text-sm text-indigo-600">{f.title}</p>
              <p className="text-xs text-gray-500 mt-1">{f.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LiberalArtsCollege({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <ClassicArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Academics", href: "#" },
            { label: "Admissions", href: "#" },
            { label: "Campus", href: "#" },
            { label: "Faculty", href: "#" },
          ],
          cta: { label: "Apply Now", href: "#" },
        },
        newsletter: {
          title: "The Meridian Review",
          subtitle: "Weekly dispatches from campus — faculty essays, student stories, and admissions news.",
          placeholder: "Your email",
        },
        footer: {
          description: "A liberal arts college cultivating curiosity, creativity, and moral courage since 1834.",
          groups: [
            { title: "Academics", links: ["Departments", "Majors", "Calendar", "Library"] },
            { title: "Admissions", links: ["Apply", "Visit", "Tuition", "Financial Aid"] },
            { title: "Campus", links: ["Tour", "Residential Life", "Dining", "Athletics"] },
          ],
          socials: ["Instagram", "Facebook", "LinkedIn"],
          copyright: "© 2026 Meridian College. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <Departments category={category.slug} variantId={variant.id} />
      <AdmissionsProcess category={category.slug} variantId={variant.id} />
      <CampusTour category={category.slug} variantId={variant.id} />
      <FacultySpotlight category={category.slug} variantId={variant.id} />
    </ClassicArchetype>
  );
}

registerTemplate("university", "liberal-arts", LiberalArtsCollege);
