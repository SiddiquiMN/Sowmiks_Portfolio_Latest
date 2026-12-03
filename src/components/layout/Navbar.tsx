"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Terminal, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "#skills", id: "skills", label: "SKILLS" },
  { href: "#experience", id: "experience", label: "EXPERIENCE" },
  { href: "#projects", id: "projects", label: "PROJECTS" },
  { href: "#about", id: "about", label: "EDUCATION" },
  { href: "#publications", id: "publications", label: "PUBLICATIONS" },
  { href: "#training", id: "training", label: "TRAINING" },
  { href: "#achievements", id: "achievements", label: "ACHIEVEMENTS" },
  { href: "#languages", id: "languages", label: "LANGUAGES" },
  { href: "#contact", id: "contact", label: "CONTACT" },
];

export function Navbar() {
  const [time, setTime] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((l) =>
      document.getElementById(l.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopCheck);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800/90 bg-[#05080B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-2 px-4 py-3.5 sm:px-8">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 font-mono text-sm font-semibold text-slate-100 transition-colors hover:text-emerald-300"
        >
          <Terminal className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{portfolioData.profile.handle}</span>
        </a>

        <nav className="hidden items-center gap-3.5 font-mono text-[11px] font-medium tracking-wider text-slate-300 lg:flex xl:gap-5 xl:text-xs">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-emerald-300 ${
                  isActive ? "text-emerald-300" : ""
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-300 sm:gap-3">
          <span className="hidden items-center gap-1.5 text-emerald-300 sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available
          </span>
          <span className="rounded border border-slate-700/80 bg-[#0D1318] px-2.5 py-1 text-slate-200">
            {time}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex cursor-pointer items-center justify-center border border-slate-700 bg-[#0D1318] p-1.5 text-cyan-300 transition-colors hover:border-emerald-400 hover:text-emerald-300 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-linked top reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-300"
      />

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-800 bg-[#05080B]/95 px-4 py-3 font-mono text-xs font-medium tracking-wider lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`border px-3 py-2.5 transition-colors ${
                      isActive
                        ? "border-emerald-400/70 bg-emerald-500/12 text-emerald-300"
                        : "border-slate-800 bg-[#0D1318] text-slate-200 hover:border-emerald-400/60 hover:text-emerald-300"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
