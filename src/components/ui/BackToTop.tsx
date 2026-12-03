"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(Math.max(-4, Math.min(4, (e.clientX - (rect.left + rect.width / 2)) * 0.2)));
    y.set(Math.max(-4, Math.min(4, (e.clientY - (rect.top + rect.height / 2)) * 0.2)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#"
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2 }}
          style={{ x: springX, y: springY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group hud-clip-sm fixed right-4 bottom-4 z-40 inline-flex items-center justify-center border border-cyan-400/45 bg-[#0D1318]/95 p-3 text-cyan-300 shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_16px_rgba(34,211,238,0.16)] backdrop-blur-sm transition-colors duration-200 hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300 hover:shadow-[0_12px_30px_rgba(16,185,129,0.28)] sm:right-6 sm:bottom-6 sm:p-3.5"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 h-1.5 w-1.5 border-t border-l border-emerald-400/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 bottom-1 h-1.5 w-1.5 border-r border-b border-emerald-400/70"
          />
          <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
