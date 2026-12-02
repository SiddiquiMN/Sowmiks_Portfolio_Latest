"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlitchTextProps {
  text: string;
  className?: string;
  targetLockOnHover?: boolean;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

export function GlitchText({
  text,
  className,
  targetLockOnHover = false,
}: GlitchTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.5;
      if (iteration >= text.length) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, [text]);

  if (!targetLockOnHover) {
    return (
      <span className={twMerge(clsx("font-mono tracking-tight", className))}>
        {display}
      </span>
    );
  }

  const words = display.split(" ");

  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono tracking-tight",
          className
        )
      )}
    >
      {words.map((word, wordIdx) => (
        <span
          key={`${wordIdx}-${text}`}
          className="inline-flex items-baseline whitespace-nowrap"
        >
          {word.split("").map((char, charIdx) => (
            <span
              key={`${wordIdx}-${charIdx}`}
              className="group/target relative inline-block cursor-crosshair px-[2px] transition-all duration-250 ease-out hover:z-20 hover:scale-105 hover:bg-[#FF2A3B]/10 hover:text-[#FF3B4E] hover:duration-0 hover:[text-shadow:0_0_12px_rgba(255,59,78,0.65)]"
            >
              {/* Subtle faded target-lock reticle centered in the middle of the letter */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center opacity-0 transition-all duration-200 group-hover/target:scale-100 group-hover/target:opacity-45 group-hover/target:duration-0"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="animate-spin text-[#FF3B4E] [animation-duration:4s]"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M12 2V6M12 18V22M2 12H6M18 12H22"
                    stroke="#FF6B4A"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="1.8" fill="#FF3B4E" />
                </svg>
              </span>

              {/* Subtle faded target-lock corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-0.5 -left-0.5 h-2 w-2 scale-125 border-t border-l border-[#FF3B4E] opacity-0 transition-all duration-200 group-hover/target:scale-100 group-hover/target:opacity-60 group-hover/target:duration-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-0.5 -right-0.5 h-2 w-2 scale-125 border-t border-r border-[#FF3B4E] opacity-0 transition-all duration-200 group-hover/target:scale-100 group-hover/target:opacity-60 group-hover/target:duration-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-2 w-2 scale-125 border-b border-l border-[#FF6B4A] opacity-0 transition-all duration-200 group-hover/target:scale-100 group-hover/target:opacity-60 group-hover/target:duration-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-2 w-2 scale-125 border-r border-b border-[#FF6B4A] opacity-0 transition-all duration-200 group-hover/target:scale-100 group-hover/target:opacity-60 group-hover/target:duration-0"
              />

              {/* Subtle horizontal laser line across middle of letter */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-0.5 -left-0.5 z-0 h-px -translate-y-1/2 scale-x-0 bg-gradient-to-r from-transparent via-[#FF3B4E]/50 to-transparent opacity-0 transition-all duration-200 group-hover/target:scale-x-100 group-hover/target:opacity-100 group-hover/target:duration-0"
              />

              <span className="relative z-10">{char}</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
