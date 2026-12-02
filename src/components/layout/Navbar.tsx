"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Terminal } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-[#00F815]/15 bg-[#010302]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-3 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-[#00F815]"
        >
          <Terminal className="h-4 w-4" />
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

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#9AA29E]">
          <span className="hidden items-center gap-1.5 text-[#00F815] sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            ONLINE
          </span>
          <span className="rounded border border-[#00F815]/20 bg-[#070D0A] px-2 py-0.5 text-[#F8F8F8]">
            {time}
          </span>
        </div>
      </div>
    </header>
  );
}
