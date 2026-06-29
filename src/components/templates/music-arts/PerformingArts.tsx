import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import MagazineArchetype from "~/components/templates/archetypes/Magazine";
import { getContent } from "~/data/content";

const ease = [0.25, 0.1, 0.25, 1] as const;

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "2026 Season Now Playing";
  const headlineFirst = hero?.headlineFirst as string ?? "Where Stories";
  const headlineAccent = hero?.headlineAccent as string ?? "Come Alive";
  const description = hero?.description as string ?? "A premier performing arts venue presenting theater, dance, music, and groundbreaking productions.";
  const primaryCta = hero?.primaryCta as string ?? "View Season";
  const secondaryCta = hero?.secondaryCta as string ?? "Plan Your Visit";
  const features = hero?.features as string[] ?? ["6 Shows/Season", "450-Seat House", "Since 1998"];
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-800/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-slate-900/40 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium tracking-wide mb-6">{badge}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              {headlineFirst}
              <br />
              <span className="text-zinc-400">{headlineAccent}</span>
            </h1>
            <p className="text-lg text-zinc-500 max-w-md leading-relaxed mb-8">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-black bg-white hover:bg-zinc-200 transition-all">{primaryCta}</a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-white border border-zinc-700 hover:border-zinc-500 transition-all">{secondaryCta}</a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {features.map((t: string, i: number) => (
                <span key={i} className="text-xs text-zinc-500 font-medium">{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-zinc-800 to-slate-900 rotate-6" />
              <div className="absolute inset-8 rounded-[1.8rem] bg-gradient-to-br from-zinc-700 to-slate-800 -rotate-3 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-zinc-800/70 backdrop-blur flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold text-sm">The Stage Awaits</p>
                  <p className="text-zinc-400 text-xs mt-1">Your story starts here</p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-zinc-900 shadow-lg border border-zinc-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-white">4.8</div>
                  <div className="text-[10px] text-zinc-500">★★★★★</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SeasonSchedule({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.seasonSchedule as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Main Stage Schedule";
  const subtitle = section?.subtitle as string ?? "Six extraordinary productions across the season";
  const cta = section?.cta as string ?? "Subscribe →";
  const shows = section?.shows as Array<{ title: string; dates: string; type: string; desc: string }> ?? [
    { title: "The Glass Menagerie", dates: "Jul 10–Aug 2", type: "Drama", desc: "Tennessee Williams' timeless classic brought to intimate new life" },
    { title: "Swing! A Musical Revue", dates: "Aug 14–Sep 6", type: "Musical", desc: "High-energy celebration of the swing era with live big band" },
    { title: "Macbeth", dates: "Sep 18–Oct 11", type: "Theatre", desc: "Shakespeare's tragedy reimagined in a modern dystopian setting" },
    { title: "Velocity Dance", dates: "Oct 22–Nov 8", type: "Dance", desc: "Contemporary dance company presenting boundary-pushing works" },
    { title: "A Christmas Carol", dates: "Nov 27–Dec 28", type: "Holiday", desc: "Annual tradition — our celebrated production returns" },
    { title: "New Voices Festival", dates: "Jan 15–Feb 1", type: "Showcase", desc: "Original one-act plays by emerging playwrights" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 font-semibold mb-2 block">2026 Season</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
            <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
          </div>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">{cta}</a>
        </motion.div>
        <div className="space-y-3">
          {shows.map((show: { title: string; dates: string; type: string; desc: string }, i: number) => (
            <motion.div key={show.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ x: 4 }} className="flex flex-col md:flex-row md:items-center gap-4 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
              <div className="md:w-32 flex-shrink-0">
                <span className="text-xs text-zinc-500 font-medium">{show.dates}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{show.title}</h3>
                <p className="text-sm text-zinc-400">{show.desc}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex px-3 py-1 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-300">{show.type}</span>
                <a href="#" className="text-sm text-white font-medium hover:text-zinc-300 transition-colors">Tickets →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditionPortal({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.auditionPortal as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Join Our Cast & Crew";
  const description = section?.description as string ?? "We hold open auditions for every production. Whether you are an actor, singer, dancer, or technician, there is a place for you on our stage.";
  const cta = section?.cta as string ?? "Sign Up for Auditions";
  const auditionDates = section?.auditionDates as string ?? "Jun 15–30 for Fall Season";
  const whatToPrepare = section?.whatToPrepare as string ?? "Two contrasting monologues or 16–32 bars";
  const opportunitiesTitle = section?.opportunitiesTitle as string ?? "Upcoming Audition Opportunities";
  const opportunities = section?.opportunities as Array<{ role: string; slots: string; deadline: string }> ?? [
    { role: "The Glass Menagerie", slots: "3 roles open", deadline: "Jun 20" },
    { role: "Swing! Musical", slots: "8 singer-dancers", deadline: "Jul 1" },
    { role: "Macbeth", slots: "5 roles + understudies", deadline: "Jul 15" },
  ];
  return (
    <section className="py-20 bg-[#0e0e16]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 font-semibold mb-2 block">Auditions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">{description}</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Audition Dates</p>
                  <p className="text-xs text-zinc-500">{auditionDates}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">What to Prepare</p>
                  <p className="text-xs text-zinc-500">{whatToPrepare}</p>
                </div>
              </div>
            </div>
            <a href="#" className="mt-6 inline-flex items-center px-6 py-3 rounded-full text-sm font-medium text-black bg-white hover:bg-zinc-200 transition-all">{cta}</a>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease }} className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
            <h3 className="text-lg font-semibold text-white mb-4">{opportunitiesTitle}</h3>
            <div className="space-y-4">
              {opportunities.map((a: { role: string; slots: string; deadline: string }) => (
                <div key={a.role} className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50">
                  <div>
                    <p className="text-sm font-medium text-white">{a.role}</p>
                    <p className="text-xs text-zinc-500">{a.slots}</p>
                  </div>
                  <span className="text-xs text-zinc-400">Deadline {a.deadline}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductionGallery({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.productionGallery as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Past Productions";
  const subtitle = section?.subtitle as string ?? "A look back at recent shows that defined our stage";
  const productions = section?.productions as Array<{ name: string; desc: string }> ?? [
    { name: "Les Misérables (2025)", desc: "Our largest production ever with a cast of 42" },
    { name: "The Nutcracker (2025)", desc: "Annual holiday tradition with live orchestra" },
    { name: "Rent (2024)", desc: "Electric revival of the beloved musical" },
    { name: "Hamlet (2024)", desc: "A bold, minimalist interpretation" },
    { name: "Chicago (2024)", desc: "Jazz-fueled razzle-dazzle production" },
    { name: "The Crucible (2023)", desc: "A hauntingly timely production" },
  ];
  return (
    <section className="py-20 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 font-semibold mb-2 block">Productions</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {productions.map((p: { name: string; desc: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06, ease }} whileHover={{ y: -4 }} className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-zinc-800 to-slate-900 border border-zinc-800 p-6 flex flex-col justify-end">
              <div className="w-10 h-10 rounded-full bg-zinc-700/50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-white">{p.name}</h3>
              <p className="text-xs text-zinc-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BoxOffice({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const section = content?.boxOffice as Record<string, unknown> | undefined;
  const heading = section?.heading as string ?? "Ticket Pricing";
  const subtitle = section?.subtitle as string ?? "Great seats at every price point";
  const pricing = section?.pricing as Array<{ name: string; price: string; desc: string }> ?? [
    { name: "Preview Night", price: "$25", desc: "Thursday performances — full experience at a great value" },
    { name: "Standard", price: "$45", desc: "Friday & Saturday evening performances" },
    { name: "Matinee", price: "$35", desc: "Saturday & Sunday afternoon performances" },
    { name: "Season Pass", price: "$199", desc: "All 6 shows at a 25% discount — best value" },
  ];
  const finePrint = section?.finePrint as string ?? "Student & senior discounts available at the box office. All sales final.";
  return (
    <section className="py-20 bg-[#0e0e16]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }} className="text-center mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 font-semibold mb-2 block">Box Office</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
          <p className="text-zinc-500 text-sm mt-1">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {pricing.map((p: { name: string; price: string; desc: string }, i: number) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease }} whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
              <h3 className="text-sm font-semibold text-white mb-1">{p.name}</h3>
              <div className="text-3xl font-bold text-white my-3">{p.price}</div>
              <p className="text-xs text-zinc-400 mb-4">{p.desc}</p>
              <a href="#" className="inline-block text-xs font-medium text-black bg-white hover:bg-zinc-200 px-5 py-2.5 rounded-full transition-all">Buy Tickets</a>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-zinc-600 mt-6">{finePrint}</p>
      </div>
    </section>
  );
}

export default function PerformingArts({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <MagazineArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Season", href: "#" },
            { label: "Auditions", href: "#" },
            { label: "Productions", href: "#" },
            { label: "Tickets", href: "#" },
            { label: "Contact", href: "#" },
          ],
          cta: { label: "Get Tickets", href: "#" },
        },
        newsletter: {
          title: "Don't Miss a Show",
          subtitle: "Season announcements, behind-the-scenes content, and exclusive presale codes in your inbox.",
          placeholder: "Your email address",
        },
        footer: {
          description: "Where stories come alive — since 1998.",
          groups: [
            { title: "Shows", links: ["Season Schedule", "Past Productions", "Auditions", "Box Office"] },
            { title: "Visit", links: ["Directions", "Seating Chart", "Accessibility", "Dining"] },
            { title: "Contact", links: ["(555) 456-7890", "boxoffice@performingarts.com", "321 Stage Road", "Tue–Sun 10am–6pm"] },
          ],
          socials: ["Instagram", "YouTube", "Twitter"],
          copyright: "© 2026 PerformingArts Theatre. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <SeasonSchedule category={category.slug} variantId={variant.id} />
      <AuditionPortal category={category.slug} variantId={variant.id} />
      <ProductionGallery category={category.slug} variantId={variant.id} />
      <BoxOffice category={category.slug} variantId={variant.id} />
    </MagazineArchetype>
  );
}

registerTemplate("music-arts", "performing-arts", PerformingArts);
