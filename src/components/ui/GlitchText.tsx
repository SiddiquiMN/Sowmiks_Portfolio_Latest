"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

export function GlitchText({ text, className }: GlitchTextProps) {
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

  return (
    <span className={twMerge(clsx("font-mono tracking-tight", className))}>
      {display}
    </span>
  );
}
