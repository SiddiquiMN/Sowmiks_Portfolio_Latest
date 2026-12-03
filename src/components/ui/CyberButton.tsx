"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CyberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: ReactNode;
}

export function CyberButton({
  variant = "primary",
  className,
  children,
  ...props
}: CyberButtonProps) {
  return (
    <button
      className={twMerge(
        clsx(
          "hud-clip-sm inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2.5 font-sans text-sm font-semibold tracking-wide transition-all duration-200",
          variant === "primary" &&
            "border border-emerald-400/60 bg-emerald-500/18 text-emerald-300 hover:bg-emerald-500/28 hover:shadow-[0_0_16px_rgba(16,185,129,0.25)]",
          variant === "secondary" &&
            "border border-slate-600 bg-[#080D11] text-slate-200 hover:border-cyan-400/60 hover:bg-cyan-500/12 hover:text-cyan-200",
          className
        )
      )}
      {...props}
    >
      {children}
    </button>
  );
}
