import { useState } from "react";
import { motion } from "framer-motion";
import { type TemplateCategory, type TemplateVariant } from "~/data/templates";
import { registerTemplate } from "~/components/templates/registry";
import SplitArchetype from "~/components/templates/archetypes/Split";
import { getContent } from "~/data/content";

const accent = "#f472b6";

function Hero({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const hero = content?.hero as Record<string, unknown> | undefined;
  const badge = hero?.badge as string ?? "Gamified Learning Experience";
  const headline = hero?.headline as string ?? "Learning That Feels Like Play";
  const description = hero?.description as string ?? "Earn badges, climb the leaderboard, and unlock achievements as you master new skills.";
  const primaryCta = hero?.primaryCta as string ?? "Play for Free";
  const secondaryCta = hero?.secondaryCta as string ?? "See How It Works";
  const features = hero?.features as string[] ?? ["50+ achievements", "10k+ learners", "4.9 average rating"];
  const titleParts = headline.split(" ");
  const lastWord = titleParts.pop() ?? "";
  const firstPart = titleParts.join(" ");
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bg-gradient-to-b from-pink-50 via-amber-50 to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-100/50 via-amber-50/30 to-transparent" />
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-pink-200/40 animate-pulse" />
      <div className="absolute bottom-32 right-20 w-16 h-16 rounded-full bg-amber-200/40 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-rose-200/30 animate-pulse" style={{ animationDelay: "2s" }} />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-pink-700 bg-pink-50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              {badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-[0.95] mb-4">
              {firstPart && <>{firstPart}<br /></>}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-amber-400">{lastWord}</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25" style={{ background: accent }}>
                {primaryCta}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                </svg>
              </a>
              <a href="#" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                {secondaryCta}
              </a>
            </div>
            {features.length > 0 && (
              <div className="flex items-center gap-6 mt-10 text-sm text-gray-400">
                {features.map((t: string) => (
                  <span key={t} className="flex items-center gap-2">
                    <span className="text-lg">🏆</span>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }} className="relative">
            <div className="aspect-square max-w-lg mx-auto relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-3xl bg-amber-200/60 -rotate-12 flex items-center justify-center">
                <span className="text-3xl">🎮</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl bg-pink-200/60 rotate-6 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-pink-100 via-amber-50 to-rose-100 rotate-6" />
              <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-pink-200 via-pink-50 to-amber-100 rotate-3" />
              <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-pink-300 via-pink-200 to-amber-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧸</div>
                  <p className="text-pink-800 font-medium text-sm">Your Adventure Awaits</p>
                  <p className="text-pink-600 text-xs mt-1">Earn your first badge today!</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BadgeSystem({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const badgeSystem = content?.badgeSystem as Record<string, unknown> | undefined;
  const heading = badgeSystem?.heading as string ?? "Collect Them All";
  const subtitle = badgeSystem?.subtitle as string ?? "Unlock achievements as you progress through your learning journey.";
  const badges = badgeSystem?.badges as Array<Record<string, unknown>> ?? [];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-3 block">Badges</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((b, i) => (
            <motion.div key={b.name as string} initial={{ opacity: 0, y: 20, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }} whileHover={{ y: -4 }}
              className={`p-5 rounded-2xl text-center border ${(b.earned as boolean) ? "border-pink-200 bg-gradient-to-b from-pink-50 to-white" : "border-gray-100 bg-gray-50 opacity-60"}`}>
              <div className={`text-4xl mb-3 ${(b.earned as boolean) ? "" : "grayscale"}`}>{b.icon as string}</div>
              <h3 className="text-xs font-semibold text-gray-900">{b.name as string}</h3>
              <p className="text-[11px] text-gray-400 mt-1">{b.desc as string}</p>
              {(b.earned as boolean) && (
                <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-medium text-pink-600">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Earned
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuizInterface({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const quizInterface = content?.quizInterface as Record<string, unknown> | undefined;
  const heading = quizInterface?.heading as string ?? "Test Your Knowledge";
  const subtitle = quizInterface?.subtitle as string ?? "Challenge yourself with quick quizzes after each module.";
  const quizQuestions = quizInterface?.questions as Array<Record<string, unknown>> ?? [];
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (idx: number) => {
    if (selected !== null || !quizQuestions[current]) return;
    setSelected(idx);
    if (idx === quizQuestions[current]!.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-3 block">Quiz</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        {quizQuestions.length > 0 && (
          <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            {!finished ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-medium text-pink-600">Question {current + 1} of {quizQuestions.length}</span>
                  <span className="text-xs text-gray-400">Score: {score}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">{(quizQuestions[current] as Record<string, unknown>)?.q as string}</h3>
                <div className="space-y-3">
                  {((quizQuestions[current] as Record<string, unknown>)?.options as string[] ?? []).map((opt: string, idx: number) => {
                    let borderColor = "border-gray-100 hover:border-pink-200";
                    const q = quizQuestions[current] as Record<string, unknown>;
                    const correctIdx = q?.correct as number;
                    if (selected !== null) {
                      if (idx === correctIdx) borderColor = "border-green-400 bg-green-50";
                      else if (idx === selected) borderColor = "border-red-400 bg-red-50";
                      else borderColor = "border-gray-100 opacity-50";
                    }
                    return (
                      <button key={idx} onClick={() => handleAnswer(idx)}
                        className={`w-full text-left p-4 rounded-xl border ${borderColor} transition-all text-sm ${selected === null ? "hover:shadow-sm cursor-pointer" : "cursor-default"}`}>
                        <span className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${selected !== null && idx === correctIdx ? "bg-green-500 text-white" : selected === idx ? "bg-red-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {selected !== null && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                    <button onClick={next} className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>
                      {current < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                    </button>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="text-5xl mb-4">{score === quizQuestions.length ? "🎉" : score >= 2 ? "👍" : "💪"}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Quiz Complete!</h3>
                <p className="text-gray-500 mb-2">You scored {score} out of {quizQuestions.length}</p>
                {score === quizQuestions.length && <p className="text-pink-600 font-medium text-sm mb-4">🏆 Perfect score! Badge unlocked!</p>}
                <button onClick={reset} className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg" style={{ background: accent }}>Try Again</button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Leaderboard({ category, variantId }: { category: string; variantId: string }) {
  const content = getContent(category, variantId);
  const leaderboard = content?.leaderboard as Record<string, unknown> | undefined;
  const heading = leaderboard?.heading as string ?? "Top Learners";
  const subtitle = leaderboard?.subtitle as string ?? "Compete, earn XP, and climb the ranks.";
  const entries = leaderboard?.entries as Array<Record<string, unknown>> ?? [];
  const yourRank = leaderboard?.yourRank as Record<string, unknown> | undefined;
  const you = yourRank ?? { rank: 12, name: "You", avatar: "😎", xp: 1450, level: 22 };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-pink-500 mb-3 block">Leaderboard</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h2>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </motion.div>
        <div className="space-y-2">
          {entries.map((p, i) => (
            <motion.div key={p.name as string} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-amber-50 border border-pink-100">
              <span className="w-8 text-center font-bold text-sm text-gray-400">#{p.rank as number}</span>
              <span className="text-2xl">{p.avatar as string}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{p.name as string}</span>
                  {(p.badge as string) && <span>{p.badge as unknown as string}</span>}
                </div>
                <p className="text-xs text-gray-400">Level {p.level as number}</p>
              </div>
              <span className="text-sm font-bold text-pink-600">{(p.xp as number).toLocaleString()} XP</span>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-4 p-4 rounded-2xl border-2 border-dashed border-pink-200 bg-pink-50/50 flex items-center gap-4">
          <span className="w-8 text-center font-bold text-sm text-gray-400">#{you.rank as number}</span>
          <span className="text-2xl">{you.avatar as string}</span>
          <div className="flex-1">
            <span className="text-sm font-semibold text-gray-900">{you.name as string}</span>
            <p className="text-xs text-gray-400">Level {you.level as number}</p>
          </div>
          <span className="text-sm font-bold text-pink-600">{(you.xp as number).toLocaleString()} XP</span>
        </motion.div>
      </div>
    </section>
  );
}

export default function PlayfulLearn({ category, variant }: { category: TemplateCategory; variant: TemplateVariant }) {
  return (
    <SplitArchetype
      variant={variant}
      category={category}
      config={{
        nav: {
          links: [
            { label: "Badges", href: "#" },
            { label: "Quiz", href: "#" },
            { label: "Leaderboard", href: "#" },
            { label: "Start", href: "#" },
          ],
          cta: { label: "Start Learning", href: "#" },
        },
        newsletter: {
          title: "Join the Adventure",
          subtitle: "Get weekly challenges, new badge alerts, and learning tips delivered to your inbox.",
          placeholder: "Enter your email",
        },
        footer: {
          description: "Making learning fun, one badge at a time. Join thousands of happy learners.",
          groups: [
            { title: "Learn", links: ["Courses", "Badges", "Leaderboard", "Quizzes"] },
            { title: "Community", links: ["Forum", "Discord", "Events", "Blog"] },
            { title: "Company", links: ["About", "Careers", "Privacy", "Terms"] },
          ],
          socials: ["Instagram", "TikTok", "Twitter", "Discord"],
          copyright: "© 2026 Playful Learn. All rights reserved.",
        },
      }}
    >
      <Hero category={category.slug} variantId={variant.id} />
      <BadgeSystem category={category.slug} variantId={variant.id} />
      <QuizInterface category={category.slug} variantId={variant.id} />
      <Leaderboard category={category.slug} variantId={variant.id} />
    </SplitArchetype>
  );
}

registerTemplate("digital-products", "playful", PlayfulLearn);
