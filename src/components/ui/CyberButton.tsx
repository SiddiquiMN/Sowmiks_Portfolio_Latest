"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CyberButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary";
  children: ReactNode;
}

export function CyberButton({
  variant = "primary",
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: CyberButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20 });
  const springY = useSpring(y, { stiffness: 280, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(pointer: fine)").matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      x.set(Math.max(-5, Math.min(5, offsetX)));
      y.set(Math.max(-4, Math.min(4, offsetY)));
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    x.set(0);
    y.set(0);
    onMouseLeave?.(e);
  };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={twMerge(
        clsx(
          "hud-clip-sm inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2.5 font-sans text-sm font-semibold tracking-wide transition-colors duration-200",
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
    </motion.button>
  );
}
