import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { UseTemplateModal } from "./UseTemplateModal";
import { type TemplateVariant, type TemplateCategory } from "~/data/templates";

interface TemplateBarProps {
  variant: TemplateVariant;
  category: TemplateCategory;
  sidebar?: boolean;
  light?: boolean;
}

export default function TemplateBar({ variant, category, sidebar, light }: TemplateBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 ${sidebar ? "md:ml-32" : ""}`}>
        <div
          className={`flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur border shadow-lg ${
            light
              ? "bg-white/90 border-gray-200"
              : "bg-gray-900/90 border-white/10"
          }`}
        >
          <span className={`text-xs ${light ? "text-gray-500" : "text-white/60"}`}>
            {variant.name}
          </span>
          <span className={`w-px h-4 ${light ? "bg-gray-200" : "bg-white/10"}`} />
          <button
            onClick={() => setOpen(true)}
            className="text-xs font-medium transition-colors hover:opacity-80"
            style={{ color: variant.color }}
          >
            Use This Template
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <UseTemplateModal
            variant={variant}
            category={category}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
