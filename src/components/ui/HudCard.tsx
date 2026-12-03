"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface HudCardProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  label?: string;
  onClick?: () => void;
}

export function HudCard({
  children,
  className,
  wrapperClassName,
  label,
  onClick,
}: HudCardProps) {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const spot = spotlightRef.current;
    if (!spot) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.opacity = "1";
    spot.style.background = `radial-gradient(340px circle at ${x}px ${y}px, rgba(34, 211, 238, 0.085), rgba(16, 185, 129, 0.04) 45%, transparent 75%)`;
  };

  const handleMouseLeave = () => {
    const spot = spotlightRef.current;
    if (spot) spot.style.opacity = "0";
  };

  return (
    <div
      onClick={onClick}
      className={twMerge(
        clsx("group relative flex min-w-0 flex-col", wrapperClassName)
      )}
    >
      {/* Folder Tab Row */}
      <div className="relative z-10 -mb-px flex items-end">
        <div className="flex min-w-0 flex-1 items-end">
          <div className="flex h-7 min-w-0 items-center gap-2 rounded-tl-md border-t border-l border-slate-700/85 bg-[#0D1318] px-3 font-mono text-[11px] font-medium tracking-wide text-cyan-300 transition-colors group-hover:border-emerald-400/60 sm:px-3.5 sm:text-xs">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate">{label ?? "Section"}</span>
          </div>
          {/* Angled folder shoulder connecting tab to body */}
          <svg
            width="22"
            height="28"
            viewBox="0 0 22 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M0 0 L22 28 L0 28 Z" fill="#0D1318" />
            <path
              d="M0 0.5 L21.5 27.5"
              className="stroke-slate-700/85 transition-colors group-hover:stroke-emerald-400/60"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Folder Body with subtle cursor spotlight */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={twMerge(
          clsx(
            "relative flex-1 overflow-hidden rounded-tr-lg rounded-b-lg border border-slate-700/80 bg-[#0D1318] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:border-emerald-400/55 group-hover:shadow-[0_14px_34px_rgba(16,185,129,0.1)] sm:p-6",
            className
          )
        )}
      >
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}
