import type { ReactNode } from "react";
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

      {/* Folder Body */}
      <div
        className={twMerge(
          clsx(
            "relative flex-1 rounded-tr-lg rounded-b-lg border border-slate-700/80 bg-[#0D1318] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:border-emerald-400/55 group-hover:shadow-[0_14px_34px_rgba(16,185,129,0.1)] sm:p-6",
            className
          )
        )}
      >
        {children}
      </div>
    </div>
  );
}
