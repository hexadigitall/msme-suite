import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SidebarArchetype from "~/components/templates/archetypes/Sidebar";
import { getContent } from "~/data/content";

const accent = "#2dd4bf";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "12,000+ members and growing";
  const headline = hero?.headline as string ?? "Learn Together. Grow Together.";
  const description = hero?.description as string ?? "A vibrant community of learners, creators, and mentors.";
  const primaryCta = hero?.primaryCta as string ?? "Join Free";
  const secondaryCta = hero?.secondaryCta as string ?? "Browse Discussions";
  const features = hero?.features as string[] ?? ["Join 12,000+ members"];
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-teal-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-100/40 via-emerald-50/20 to-transparent" />
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #5eead4 1px, transparent 0)`, backgroundSize: "24px 24px" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-teal-700 bg-teal-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.95] mb-4">
              Learn Together.
              <br />
              <span className="text-teal-500">Grow Together.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/25" style={{ background: accent }}>
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                {secondaryCta}
              </a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-2">
                  {["AS", "MK", "JL", "RT", "PN"].map((i, idx) => (
                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-teal-200 to-emerald-200 flex items-center justify-center text-[10px] font-bold text-teal-800 ${idx === 0 ? "" : "-ml-2"}`}>{i}</div>
                  ))}
                </div>
                <span className="text-sm text-gray-400">{features[0]}</span>
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-teal-100 via-white to-emerald-50 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-teal-200 via-teal-50 to-emerald-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-teal-300 via-teal-200 to-emerald-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-teal-800 font-medium text-sm">Community First</p>
                  <p className="text-teal-600 text-xs mt-1">Together we achieve more</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DiscussionBoards({ category, variantId }: { category: string; variantId: string }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const content = getContent(category, variantId);
  const discussionBoards = content?.discussionBoards as Record<string, unknown> | undefined;
  const heading = discussionBoards?.heading as string ?? "What's Being Discussed";
  const tags = discussionBoards?.tags as string[] ?? ["All", "Productivity", "Portfolio", "Design", "Discussion", "Career", "Tech"];
  const discussions = discussionBoards?.discussions as Array<Record<string, unknown>> ?? [];

  const filtered = activeTag && activeTag !== "All"
    ? discussions.filter((d: Record<string, unknown>) => d.tag === activeTag)
    : discussions;

  return (
    <section className="py-20 bg-gray-50" id="discussions">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-end justify-between mb-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Discussions</span>
              <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
            </div>
            <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">View All →</a>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((t) => (
              <button key={t} onClick={() => setActiveTag(t === activeTag ? null : t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeTag === t ? "bg-teal-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}>{t}</button>
            ))}
          </div>
          <div className="space-y-3">
            {filtered.map((d, i) => (
              <motion.div key={d.title as string} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }} whileHover={{ y: -2 }}
                className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-teal-100 cursor-pointer transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-200 to-emerald-200 flex items-center justify-center text-xs font-bold text-teal-800 shrink-0">{d.avatar as string}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-gray-900">{d.title as string}</h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium text-teal-700 bg-teal-50 shrink-0">{d.tag as string}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span>{d.author as string}</span>
                      <span>·</span>
                      <span>{d.replies as number} replies</span>
                      <span>·</span>
                      <span>{d.views as number} views</span>
                      <span>·</span>
                      <span>{d.time as string}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MemberDirectory({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const memberDirectory = content?.memberDirectory as Record<string, unknown> | undefined;
  const heading = memberDirectory?.heading as string ?? "Meet Our Members";
  const subtitle = memberDirectory?.subtitle as string ?? "Connect with like-minded learners from around the world.";
  const members = memberDirectory?.members as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white" id="directory">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Directory</span>
              <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
              <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
            </div>
            <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">View All →</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {members.map((m, i) => (
              <motion.div key={m.name as string} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }} whileHover={{ y: -4 }}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-center">
                <div className="relative w-16 h-16 mx-auto mb-3">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-teal-200 to-emerald-200 flex items-center justify-center text-sm font-bold text-teal-800">{m.avatar as string}</div>
                  {(m.active as boolean) && <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-400 border-2 border-white" />}
                </div>
                <h3 className="text-sm font-semibold text-gray-900">{m.name as string}</h3>
                <p className="text-xs text-gray-500">{m.role as string}</p>
                <p className="text-xs text-gray-400 mt-0.5">{m.location as string}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function GroupChallenges({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const groupChallenges = content?.groupChallenges as Record<string, unknown> | undefined;
  const heading = groupChallenges?.heading as string ?? "Join a Challenge";
  const subtitle = groupChallenges?.subtitle as string ?? "Push your skills further with timed, community-driven challenges.";
  const challenges = groupChallenges?.challenges as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-gray-50" id="challenges">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Challenges</span>
              <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
              <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
            </div>
            <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">View All →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {challenges.map((c, i) => (
              <motion.div key={c.name as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white border border-gray-100">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center text-2xl mb-4">{c.icon as string}</div>
                <h3 className="text-base font-semibold text-gray-900">{c.name as string}</h3>
                <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                  <span>{(c.participants as number).toLocaleString()} participants</span>
                  <span className="w-px h-3 bg-gray-200" />
                  <span>{c.daysLeft as number} days left</span>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-gray-500">{Math.round(((c.participants as number) / 500) * 100)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400" style={{ width: `${((c.participants as number) / 500) * 100}%` }} />
                  </div>
                </div>
                <button className="mt-5 w-full py-2.5 rounded-full text-xs font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>Join Challenge</button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LiveEvents({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const liveEvents = content?.liveEvents as Record<string, unknown> | undefined;
  const heading = liveEvents?.heading as string ?? "Upcoming Events";
  const subtitle = liveEvents?.subtitle as string ?? "Learn together in real-time. Workshops, AMAs, and hackathons.";
  const events = liveEvents?.events as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white" id="events">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-500 mb-2 block">Events</span>
              <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
              <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
            </div>
            <a href="#" className="text-sm text-teal-600 hover:text-teal-700 transition-colors">View Calendar →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {events.map((e, i) => (
              <motion.div key={e.title as string} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-medium text-teal-700 bg-teal-50">{e.type as string}</span>
                  <span className="text-xs text-gray-400">{e.date as string}</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{e.title as string}</h3>
                <p className="text-xs text-gray-400 mb-4">{e.time as string} · {(e.attendees as number).toLocaleString()} attending</p>
                <button className="w-full py-2.5 rounded-full text-xs font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>RSVP Now</button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function CommunityHub({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SidebarArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Discussions", href: "#" },
            { label: "Directory", href: "#" },
            { label: "Challenges", href: "#" },
            { label: "Events", href: "#" },
          ],
          cta: { label: "Join Community", href: "#" },
        },
        newsletter: {
          title: "Stay Connected",
          subtitle: "Get weekly community highlights, challenge invites, and member stories.",
          placeholder: "Your email",
        },
        footer: {
          description: "A thriving community of learners. Together, we grow.",
          groups: [
            { title: "Community", links: ["Discussions", "Members", "Challenges", "Events"] },
            { title: "Resources", links: ["Blog", "Guides", "FAQ", "Support"] },
            { title: "Company", links: ["About", "Careers", "Privacy", "Terms"] },
          ],
          socials: ["Discord", "Twitter", "GitHub", "LinkedIn"],
          copyright: "© 2026 Community Hub. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <DiscussionBoards category={category.slug} variantId={variant.id} />
      <MemberDirectory category={category.slug} variantId={variant.id} />
      <GroupChallenges category={category.slug} variantId={variant.id} />
      <LiveEvents category={category.slug} variantId={variant.id} />
    </SidebarArchetype>
  );
}

registerTemplate("digital-products", "community", CommunityHub);
