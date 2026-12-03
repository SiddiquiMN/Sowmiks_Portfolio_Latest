"use client";

import { useEffect, useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "#about", label: "PROFILE" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#skills", label: "SKILLS" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#publications", label: "RESEARCH" },
  { href: "#contact", label: "CONTACT" },
];

export function Navbar() {
  const [time, setTime] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);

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

        <nav className="hidden items-center gap-6 font-mono text-xs font-medium tracking-wider text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-emerald-300"
            >
              {link.label}
            </a>
          ))}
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
            className="inline-flex cursor-pointer items-center justify-center border border-slate-700 bg-[#0D1318] p-1.5 text-cyan-300 transition-colors hover:border-emerald-400 hover:text-emerald-300 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-[#05080B]/95 px-4 py-3 font-mono text-xs font-medium tracking-wider md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border border-slate-800 bg-[#0D1318] px-3 py-2.5 text-slate-200 transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
