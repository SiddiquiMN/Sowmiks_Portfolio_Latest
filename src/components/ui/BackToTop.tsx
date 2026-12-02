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
      className="hud-clip-sm fixed right-3 bottom-3 z-40 inline-flex items-center justify-center border border-[#00F815]/60 bg-[#070D0A]/95 p-2.5 text-[#00F815] shadow-[0_0_20px_rgba(0,248,21,0.25)] transition-all hover:border-[#03E6F2] hover:bg-[#00F815]/15 hover:text-[#03E6F2] hover:shadow-[0_0_24px_rgba(3,230,242,0.35)] sm:right-5 sm:bottom-5 sm:p-3"
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}
