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
      <div className="relative z-10 -mb-px flex items-end justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-end">
          <div className="flex h-7 min-w-0 items-center gap-1.5 rounded-tl-md border-t border-l border-[#00F815]/45 bg-[#070D0A] px-2.5 font-mono text-[10px] font-medium tracking-widest text-[#03E6F2] uppercase transition-colors group-hover:border-[#00F815]/80 sm:gap-2 sm:px-3.5 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F815] shadow-[0_0_6px_#00F815]" />
            <span className="truncate">{label ?? "DIR_NODE"}</span>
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
            <path d="M0 0 L22 28 L0 28 Z" fill="#070D0A" />
            <path
              d="M0 0.5 L21.5 27.5"
              className="stroke-[#00F815]/45 transition-colors group-hover:stroke-[#00F815]/80"
              strokeWidth="1"
            />
          </svg>
        </div>

        <span className="mr-3 mb-1.5 hidden shrink-0 font-mono text-[10px] tracking-wider text-[#9AA29E]/65 sm:inline">
          {"// FOLDER_NODE"}
        </span>
      </div>

      {/* Folder Body */}
      <div
        className={twMerge(
          clsx(
            "relative flex-1 rounded-tr-lg rounded-b-lg border border-[#00F815]/35 bg-[#070D0A]/95 p-4 shadow-[0_0_24px_rgba(0,248,21,0.06)] transition-all duration-300 group-hover:border-[#00F815]/80 group-hover:shadow-[0_0_28px_rgba(0,248,21,0.14)] sm:p-6",
            className
          )
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-3 h-0.5 w-8 bg-[#03E6F2]/40 transition-colors group-hover:bg-[#00F815]/80"
        />
        {children}
      </div>
    </div>
  );
}
