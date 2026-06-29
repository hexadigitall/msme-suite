import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
import { type TemplateVariant, type TemplateCategory } from "~/data/templates";

interface UseTemplateModalProps {
  variant: TemplateVariant;
  category: TemplateCategory;
  onClose: () => void;
}

const COLOR_PRESETS = [
  "#4F46E5",
  "#059669",
  "#DC2626",
  "#D97706",
  "#7C3AED",
  "#EC4899",
  "#0891B2",
  "#6366F1",
];

export function UseTemplateModal({ variant, category, onClose }: UseTemplateModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<"form" | "success">("form");
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const [color, setColor] = useState(variant.color);
  const [email, setEmail] = useState("");

  const allPresets = COLOR_PRESETS.includes(variant.color)
    ? COLOR_PRESETS
    : [variant.color, ...COLOR_PRESETS.slice(0, 7)];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { businessName: businessName || variant.name, tagline, color, email };
    try {
      localStorage.setItem(`template-${category.slug}-${variant.id}`, JSON.stringify(data));
    } catch {
      /* storage unavailable */
    }
    setStep("success");
    setTimeout(() => {
      router.push(`/templates/${category.slug}/${variant.id}/setup`);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {step === "form" ? (
          <>
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-sm text-gray-500">
                  {category.icon} {category.name}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-1">
                  {variant.name}
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">{variant.tagline}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={variant.name}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-400/20 transition-all placeholder:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder={variant.tagline}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-400/20 transition-all placeholder:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {allPresets.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setColor(p)}
                      className={`w-8 h-8 rounded-full transition-all ${
                        color === p
                          ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                          : "ring-1 ring-gray-200 ring-offset-1"
                      }`}
                      style={{ background: p }}
                      aria-label={`Select color ${p}`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-400/20 transition-all placeholder:text-gray-300"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-medium text-white transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: color }}
              >
                Generate My Site
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-xl font-bold text-gray-900">
              Your site is ready!
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Taking you to your customized {variant.name} template...
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
