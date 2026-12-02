"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderOpen,
  Pause,
  Play,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

interface ProjectsSolarSystemProps {
  onInspectProject: (project: ProjectItem) => void;
}

const STAGE_W = 1000;
const STAGE_H = 540;
const CENTER_X = 500;
const CENTER_Y = 270;
const TILT_RAD = (-9 * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);
const ORBIT_SPEED_RAD_PER_SEC = 0.13;

// Well-spread initial angles so planets never cluster or overlap labels
const INITIAL_ANGLES = [
  0.35, 2.75, 5.15, 1.25, 3.65, 6.0, 2.0, 4.4, 0.85, 3.2,
];

const SHORT_NAMES: Record<string, string> = {
  "pharmacy-erp": "Pharmacy ERP",
  "assignment-submission": "Assignment App",
  "thaura-sqa": "Thaura SQA",
  "mist-readers-dbms": "Reader's DBMS",
  "siamese-lstm": "Siamese-LSTM",
  "anchor-eye": "Anchor Eye",
  "garibook-clone": "Garibook UI",
  "powerbi-dashboards": "Power BI Suite",
  "attendance-java": "Attendance Java",
  "explore-360": "Explore 360",
};

const STARS = [
  { x: 6, y: 12, s: 1.5, o: 0.7 },
  { x: 13, y: 34, s: 1.2, o: 0.5 },
  { x: 21, y: 18, s: 2, o: 0.65 },
  { x: 30, y: 8, s: 1.4, o: 0.55 },
  { x: 43, y: 14, s: 1.8, o: 0.6 },
  { x: 63, y: 11, s: 1.4, o: 0.7 },
  { x: 76, y: 21, s: 2, o: 0.8 },
  { x: 88, y: 13, s: 1.3, o: 0.55 },
  { x: 93, y: 37, s: 1.6, o: 0.6 },
  { x: 85, y: 74, s: 1.5, o: 0.65 },
  { x: 71, y: 86, s: 2, o: 0.7 },
  { x: 56, y: 91, s: 1.2, o: 0.45 },
  { x: 36, y: 84, s: 1.6, o: 0.6 },
  { x: 18, y: 79, s: 2, o: 0.75 },
  { x: 9, y: 63, s: 1.3, o: 0.5 },
  { x: 26, y: 49, s: 1.1, o: 0.45 },
  { x: 68, y: 44, s: 1.2, o: 0.45 },
  { x: 94, y: 61, s: 1.4, o: 0.6 },
  { x: 48, y: 88, s: 1.5, o: 0.5 },
  { x: 79, y: 48, s: 1.2, o: 0.5 },
];

function getPlanetStyle(category: ProjectItem["category"], index: number) {
  switch (category) {
    case "ERP & Full-Stack":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #DCFFE0 0%, #00F815 45%, #064E1B 100%)",
        glow: "0 0 22px rgba(0, 248, 21, 0.75)",
        hasRing: index === 0,
        size: index === 0 ? 32 : 25,
      };
    case "SQA & Security":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #E0FCFF 0%, #03E6F2 48%, #084152 100%)",
        glow: "0 0 22px rgba(3, 230, 242, 0.8)",
        hasRing: true,
        size: 30,
      };
    case "AI / ML & Data":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #FFF3C4 0%, #F59E0B 48%, #5B2E04 100%)",
        glow: "0 0 20px rgba(245, 158, 11, 0.7)",
        hasRing: index === 4,
        size: index === 4 ? 29 : 25,
      };
    case "Frontend & UI":
    default:
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #E0F2FE 0%, #38BDF8 48%, #1E3A8A 100%)",
        glow: "0 0 20px rgba(56, 189, 248, 0.72)",
        hasRing: false,
        size: 24,
      };
  }
}

function getOrbitPosition(idx: number, elapsedSec: number, isSelected: boolean) {
  const rx = 115 + idx * 36;
  const ry = rx * 0.4;
  const angle = (INITIAL_ANGLES[idx] ?? idx * 2.3) + elapsedSec * ORBIT_SPEED_RAD_PER_SEC;

  const xLocal = rx * Math.cos(angle);
  const yLocal = ry * Math.sin(angle);
  const xPx = CENTER_X + xLocal * COS_TILT - yLocal * SIN_TILT;
  const yPx = CENTER_Y + xLocal * SIN_TILT + yLocal * COS_TILT;

  const depthSin = Math.sin(angle);
  const depthScale = 0.86 + 0.22 * ((depthSin + 1) / 2);

  return {
    leftPct: (xPx / STAGE_W) * 100,
    topPct: (yPx / STAGE_H) * 100,
    scale: isSelected ? 1.2 : depthScale,
    zIndex: isSelected ? 40 : depthSin >= 0 ? 30 : 10,
  };
}

export function ProjectsSolarSystem({
  onInspectProject,
}: ProjectsSolarSystemProps) {
  const projects = portfolioData.projects;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const pausedRef = useRef(false);
  const hoverRef = useRef(false);
  const selectedRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    selectedRef.current = selectedIndex;
    // Immediately update selected planet scale/zIndex even if paused
    planetRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pos = getOrbitPosition(idx, elapsedRef.current, idx === selectedIndex);
      el.style.transform = `translate3d(-50%, -50%, 0) scale(${pos.scale.toFixed(3)})`;
      el.style.zIndex = String(pos.zIndex);
    });
  }, [selectedIndex]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !hoverRef.current) {
        elapsedRef.current += dt;
        const t = elapsedRef.current;
        const activeIdx = selectedRef.current;

        for (let i = 0; i < projects.length; i++) {
          const el = planetRefs.current[i];
          if (!el) continue;
          const pos = getOrbitPosition(i, t, i === activeIdx);
          el.style.left = `${pos.leftPct.toFixed(3)}%`;
          el.style.top = `${pos.topPct.toFixed(3)}%`;
          el.style.transform = `translate3d(-50%, -50%, 0) scale(${pos.scale.toFixed(3)})`;
          el.style.zIndex = String(pos.zIndex);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [projects.length]);

  const selectedProject =
    selectedIndex !== null ? projects[selectedIndex] ?? null : null;

  const handleStep = (delta: number) => {
    setSelectedIndex((prev) => {
      if (prev === null) return delta >= 0 ? 0 : projects.length - 1;
      return (prev + delta + projects.length) % projects.length;
    });
  };

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      {/* Orbital Solar System: Full-width by default, splits cleanly when a planet is clicked */}
      <HudCard
        label="ORBITAL_PROJECT_SYSTEM"
        wrapperClassName={
          selectedProject ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12"
        }
        className="flex flex-col justify-between border-[#00F815]/55 p-4 shadow-[0_0_38px_rgba(0,248,21,0.14)] sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00F815]" />
            <span className="text-[#B8C4BE]">
              {selectedProject
                ? `INSPECTING: ${selectedProject.title.toUpperCase()}`
                : "CLICK ANY ORBITING PLANET TO OPEN PROJECT DETAILS"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous project orbit"
              className="cursor-pointer border border-[#00F815]/35 bg-[#010302] p-1.5 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#03E6F2]/50 bg-[#03E6F2]/12 px-3 py-1.5 text-[#03E6F2] transition-colors hover:bg-[#03E6F2]/22"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  RESUME
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  PAUSE
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next project orbit"
              className="cursor-pointer border border-[#00F815]/35 bg-[#010302] p-1.5 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Large Highlighted Orbital Space Viewport */}
        <div
          onClick={() => {
            if (selectedIndex !== null) setSelectedIndex(null);
          }}
          className={`relative aspect-[1000/540] w-full overflow-hidden rounded-md border border-[#00F815]/35 bg-[#020503] shadow-[inset_0_0_50px_rgba(0,248,21,0.06)] ${
            selectedProject ? "cursor-pointer" : ""
          }`}
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 50%, rgba(255, 176, 32, 0.14) 0%, rgba(3, 230, 242, 0.09) 38%, rgba(0, 248, 21, 0.05) 66%, rgba(1, 3, 2, 0.99) 100%)",
          }}
        >
          {STARS.map((star, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-white"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.s}px`,
                height: `${star.s}px`,
                opacity: star.o,
              }}
            />
          ))}

          {/* Tilted Elliptical Orbit Rings */}
          <svg
            viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <g transform={`rotate(-9 ${CENTER_X} ${CENTER_Y})`}>
              {projects.map((project, idx) => {
                const rx = 115 + idx * 36;
                const ry = rx * 0.4;
                const isSelected = idx === selectedIndex;
                return (
                  <ellipse
                    key={project.id}
                    cx={CENTER_X}
                    cy={CENTER_Y}
                    rx={rx}
                    ry={ry}
                    fill="none"
                    stroke={isSelected ? "#00F815" : "#03E6F2"}
                    strokeOpacity={isSelected ? 0.8 : 0.25}
                    strokeWidth={isSelected ? 1.8 : 1.05}
                    strokeDasharray={isSelected ? "none" : "4 4"}
                  />
                );
              })}
            </g>
          </svg>

          {/* Glowing Cyber Core Sun */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <div
              className={`relative flex items-center justify-center rounded-full ${
                selectedProject
                  ? "h-10 w-10 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
                  : "h-11 w-11 sm:h-18 sm:w-18 lg:h-24 lg:w-24"
              }`}
            >
              <div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #FFF8C9 0%, #FFB020 42%, #EA580C 78%, #00F815 100%)",
                  boxShadow:
                    "0 0 48px rgba(255, 176, 32, 0.72), 0 0 90px rgba(0, 248, 21, 0.32)",
                }}
              />
              <span className="absolute -inset-3 animate-spin rounded-full border border-dashed border-[#00F815]/50 [animation-duration:22s]" />
            </div>
          </div>

          {/* Orbiting Project Planets (Direct DOM rAF updates for 60/120fps smoothness) */}
          {projects.map((project, idx) => {
            const init = getOrbitPosition(idx, 0, idx === selectedIndex);
            const isSelected = idx === selectedIndex;
            const style = getPlanetStyle(project.category, idx);

            return (
              <button
                key={project.id}
                ref={(el) => {
                  planetRefs.current[idx] = el;
                }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((prev) => (prev === idx ? null : idx));
                }}
                onMouseEnter={() => {
                  hoverRef.current = true;
                }}
                onMouseLeave={() => {
                  hoverRef.current = false;
                }}
                aria-label={`Select ${project.title}`}
                style={{
                  left: `${init.leftPct.toFixed(3)}%`,
                  top: `${init.topPct.toFixed(3)}%`,
                  zIndex: init.zIndex,
                  transform: `translate3d(-50%, -50%, 0) scale(${init.scale.toFixed(3)})`,
                  willChange: "left, top, transform",
                }}
                className="group/planet absolute flex cursor-pointer flex-col items-center focus:outline-none"
              >
                <span className="relative flex scale-[0.58] items-center justify-center sm:scale-[0.82] lg:scale-100">
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-2 animate-pulse rounded-full border-2 border-[#00F815] shadow-[0_0_16px_rgba(0,248,21,0.7)]"
                    />
                  ) : null}

                  {style.hasRing ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute h-4 w-13 -rotate-18 rounded-full border border-[#03E6F2]/75"
                    />
                  ) : null}

                  <span
                    className="block rounded-full transition-shadow duration-200"
                    style={{
                      width: `${style.size}px`,
                      height: `${style.size}px`,
                      background: style.gradient,
                      boxShadow: style.glow,
                    }}
                  />
                </span>

                <span
                  className={`mt-1 rounded border px-1.5 py-0.5 font-mono text-[8px] whitespace-nowrap transition-colors sm:mt-1.5 sm:px-2 sm:text-[10px] ${
                    isSelected
                      ? "block border-[#00F815] bg-[#010302]/95 font-semibold text-[#00F815] shadow-[0_0_10px_rgba(0,248,21,0.3)]"
                      : "hidden border-[#00F815]/30 bg-[#010302]/90 text-[#D0DBD5] group-hover/planet:border-[#03E6F2] group-hover/planet:text-[#03E6F2] sm:block"
                  }`}
                >
                  {SHORT_NAMES[project.id] ?? project.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Node Selector Strip */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev === idx ? null : idx))
              }
              className={`cursor-pointer truncate border px-2 py-1.5 text-left font-mono text-[10px] transition-colors sm:px-2.5 sm:text-[11px] ${
                idx === selectedIndex
                  ? "border-[#00F815] bg-[#00F815]/20 font-semibold text-[#00F815] shadow-[0_0_10px_rgba(0,248,21,0.2)]"
                  : "border-[#00F815]/25 bg-[#010302] text-[#B8C4BE] hover:border-[#03E6F2]/60 hover:text-[#03E6F2]"
              }`}
            >
              {String(idx + 1).padStart(2, "0")}.{" "}
              {SHORT_NAMES[project.id] ?? project.title}
            </button>
          ))}
        </div>
      </HudCard>

      {/* Right: Appears ONLY when a planet is clicked */}
      <AnimatePresence>
        {selectedProject && selectedIndex !== null ? (
          <motion.div
            key="orbital-detail-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            className="flex min-w-0 lg:col-span-5 xl:col-span-4"
          >
            <HudCard
              label={`ORBIT_NODE_${String(selectedIndex + 1).padStart(2, "0")} // ${selectedProject.category}`}
              wrapperClassName="w-full"
              className="flex flex-col justify-between border-[#00F815]/60"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-1 flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] tracking-widest text-[#03E6F2] uppercase">
                          ACTIVE_ORBITAL_TARGET
                        </p>
                        <h3 className="mt-1 font-mono text-xl font-bold text-[#00F815]">
                          {selectedProject.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(null)}
                        aria-label="Close selected project panel"
                        title="Back to full-width orbit"
                        className="cursor-pointer border border-[#00F815]/35 bg-[#010302] p-1.5 text-[#9AA29E] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-[#C4D0CA]">
                      {selectedProject.description}
                    </p>

                    <div className="border border-[#00F815]/20 bg-[#010302] p-3.5">
                      <p className="mb-2 font-mono text-[11px] tracking-wider text-[#03E6F2] uppercase">
                        SYSTEM_HIGHLIGHTS
                      </p>
                      <ul className="space-y-2 text-xs leading-relaxed text-[#B8C4BE]">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="font-mono text-[#00F815]">
                              &gt;
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#03E6F2]/30 bg-[#010302] px-2 py-0.5 font-mono text-[11px] text-[#03E6F2]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#00F815]/20 pt-4 font-mono text-[11px]">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#00F815]/55 bg-[#00F815]/12 px-3 py-1.5 font-semibold text-[#00F815] transition-all hover:bg-[#00F815]/25 hover:shadow-[0_0_12px_rgba(0,248,21,0.3)]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        REPOSITORY
                      </a>
                    ) : null}
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#03E6F2]/55 bg-[#03E6F2]/12 px-3 py-1.5 font-semibold text-[#03E6F2] transition-all hover:bg-[#03E6F2]/25 hover:shadow-[0_0_12px_rgba(3,230,242,0.3)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        LIVE_DEMO
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onInspectProject(selectedProject)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-1.5 border border-[#00F815]/35 bg-[#010302] px-3 py-1.5 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      OPEN_DIR
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </HudCard>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
