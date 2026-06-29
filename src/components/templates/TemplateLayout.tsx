import { type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";

type Props = {
  title: string;
  icon?: string;
  children: ReactNode;
};

export default function TemplateLayout({ title, icon, children }: Props) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/templates"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Templates
            </Link>
            <span className="text-white/[0.06]">/</span>
            <span className="text-sm text-white/80">{title}</span>
          </div>

          <div className="flex items-center gap-4">
            {icon && (
              <div className="flex items-center gap-1.5 text-xs text-white/30">
                <span className="w-5 h-5 rounded flex items-center justify-center bg-white/[0.04] text-[10px]">{icon}</span>
                Preview
              </div>
            )}
            <a
              href="#"
              className="px-4 py-1.5 text-xs font-medium text-white rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 transition-all shadow-lg shadow-indigo-500/25"
            >
              Use This Template
            </a>
          </div>
        </div>
      </nav>

      <motion.main
        key={router.asPath}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
    </div>
  );
}
