"use client";

import { useEffect, useState } from "react";
import { Menu, ShieldCheck, Terminal, X } from "lucide-react";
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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#00F815]/15 bg-[#010302]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-2 px-4 py-3 sm:px-8">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 font-mono text-xs font-semibold text-[#00F815] sm:text-sm"
        >
          <Terminal className="h-4 w-4 shrink-0" />
          <span>{portfolioData.profile.handle}</span>
        </a>

        <nav className="hidden items-center gap-5 font-mono text-xs text-[#9AA29E] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#00F815]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 font-mono text-[11px] text-[#9AA29E] sm:gap-3">
          <span className="hidden items-center gap-1.5 text-[#00F815] sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            ONLINE
          </span>
          <span className="rounded border border-[#00F815]/20 bg-[#070D0A] px-2 py-0.5 text-[#F8F8F8]">
            {time}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex cursor-pointer items-center justify-center border border-[#00F815]/35 bg-[#070D0A] p-1.5 text-[#00F815] transition-colors hover:border-[#00F815] md:hidden"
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
          className="border-t border-[#00F815]/15 bg-[#010302]/95 px-4 py-3 font-mono text-xs md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border border-[#00F815]/20 bg-[#070D0A] px-3 py-2 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
              >
                <span className="mr-1.5 text-[#00F815]">&gt;</span>
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
