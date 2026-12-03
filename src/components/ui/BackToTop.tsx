"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#"
      aria-label="Back to top"
      title="Back to top"
      className="group hud-clip-sm fixed right-4 bottom-4 z-40 inline-flex items-center justify-center border border-cyan-400/45 bg-[#0D1318]/95 p-3 text-cyan-300 shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_16px_rgba(34,211,238,0.16)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300 hover:shadow-[0_12px_30px_rgba(16,185,129,0.28)] sm:right-6 sm:bottom-6 sm:p-3.5"
    >
      {/* Corner micro accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1 h-1.5 w-1.5 border-t border-l border-emerald-400/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1 bottom-1 h-1.5 w-1.5 border-r border-b border-emerald-400/70"
      />
      <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </a>
  );
}
