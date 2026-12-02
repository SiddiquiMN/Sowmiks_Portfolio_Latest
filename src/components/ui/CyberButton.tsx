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
          "hud-clip-sm inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200",
          variant === "primary" &&
            "border border-[#00F815]/60 bg-[#00F815]/15 text-[#00F815] hover:bg-[#00F815]/25 hover:shadow-[0_0_18px_rgba(0,248,21,0.35)]",
          variant === "secondary" &&
            "border border-[#03E6F2]/50 bg-[#070D0A]/90 text-[#03E6F2] hover:bg-[#03E6F2]/15 hover:shadow-[0_0_16px_rgba(3,230,242,0.3)]",
          className
        )
      )}
      {...props}
    >
      {children}
    </button>
  );
}
