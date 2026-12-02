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
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

interface ProjectsSolarSystemProps {
  onInspectProject: (project: ProjectItem) => void;
}

const STAGE_W = 800;
const STAGE_H = 520;
const CENTER_X = 400;
const CENTER_Y = 260;
const TILT_RAD = (-10 * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);

const INITIAL_ANGLES = [
  0.45, 2.45, 3.95, 1.2, 3.15, 5.2, 0.05, 1.95, 4.6, 5.85,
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
  { x: 7, y: 12, s: 1.5, o: 0.7 },
  { x: 14, y: 34, s: 1, o: 0.45 },
  { x: 22, y: 18, s: 2, o: 0.65 },
  { x: 31, y: 8, s: 1.2, o: 0.5 },
  { x: 43, y: 15, s: 1.8, o: 0.6 },
  { x: 64, y: 11, s: 1.4, o: 0.7 },
  { x: 76, y: 22, s: 2, o: 0.8 },
  { x: 88, y: 14, s: 1.2, o: 0.55 },
  { x: 92, y: 38, s: 1.6, o: 0.6 },
  { x: 84, y: 74, s: 1.5, o: 0.65 },
  { x: 71, y: 86, s: 2, o: 0.7 },
  { x: 56, y: 91, s: 1.2, o: 0.45 },
  { x: 36, y: 84, s: 1.6, o: 0.6 },
  { x: 18, y: 79, s: 2, o: 0.75 },
  { x: 9, y: 63, s: 1.3, o: 0.5 },
  { x: 26, y: 49, s: 1, o: 0.4 },
  { x: 68, y: 44, s: 1.2, o: 0.45 },
  { x: 94, y: 61, s: 1.4, o: 0.6 },
];

function getPlanetStyle(category: ProjectItem["category"], index: number) {
  switch (category) {
    case "ERP & Full-Stack":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #DCFFE0 0%, #00F815 45%, #064E1B 100%)",
        glow: "0 0 18px rgba(0, 248, 21, 0.7)",
        accent: "#00F815",
        hasRing: index === 0,
        size: index === 0 ? 28 : 22,
      };
    case "SQA & Security":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #E0FCFF 0%, #03E6F2 48%, #084152 100%)",
        glow: "0 0 20px rgba(3, 230, 242, 0.75)",
        accent: "#03E6F2",
        hasRing: true,
        size: 27,
      };
    case "AI / ML & Data":
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #FFF3C4 0%, #F59E0B 48%, #5B2E04 100%)",
        glow: "0 0 18px rgba(245, 158, 11, 0.65)",
        accent: "#F59E0B",
        hasRing: index === 4,
        size: index === 4 ? 26 : 22,
      };
    case "Frontend & UI":
    default:
      return {
        gradient:
          "radial-gradient(circle at 32% 30%, #E0F2FE 0%, #38BDF8 48%, #1E3A8A 100%)",
        glow: "0 0 18px rgba(56, 189, 248, 0.68)",
        accent: "#38BDF8",
        hasRing: false,
        size: 21,
      };
  }
}

export function ProjectsSolarSystem({
  onInspectProject,
}: ProjectsSolarSystemProps) {
  const projects = portfolioData.projects;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveringPlanet, setIsHoveringPlanet] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = isPaused || isHoveringPlanet;
  }, [isPaused, isHoveringPlanet]);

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
      if (!pausedRef.current) {
        setElapsedSec((prev) => prev + dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const selectedProject = projects[selectedIndex] ?? projects[0];

  const handleStep = (delta: number) => {
    setSelectedIndex((prev) => (prev + delta + projects.length) % projects.length);
  };

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      {/* Left: Interactive Tilted 3D Orbital Solar System */}
      <HudCard
        label="ORBITAL_PROJECT_SYSTEM"
        wrapperClassName="lg:col-span-7"
        className="flex flex-col justify-between p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-[#9AA29E]">
            CLICK OR HOVER ANY PLANET TO INSPECT DEPLOYMENT
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous project orbit"
              className="cursor-pointer border border-[#00F815]/30 bg-[#010302] p-1 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#03E6F2]/45 bg-[#03E6F2]/10 px-2.5 py-1 text-[#03E6F2] transition-colors hover:bg-[#03E6F2]/20"
            >
              {isPaused ? (
                <>
                  <Play className="h-3 w-3" />
                  RESUME
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" />
                  PAUSE
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next project orbit"
              className="cursor-pointer border border-[#00F815]/30 bg-[#010302] p-1 text-[#B8C4BE] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Orbital Space Viewport */}
        <div
          className="relative aspect-[16/10.5] w-full overflow-hidden rounded-md border border-[#00F815]/25 bg-[#020503]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 50%, rgba(255, 176, 32, 0.12) 0%, rgba(3, 230, 242, 0.08) 38%, rgba(0, 248, 21, 0.04) 64%, rgba(1, 3, 2, 0.98) 100%)",
          }}
        >
          {/* Starfield */}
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
            <g transform={`rotate(-10 ${CENTER_X} ${CENTER_Y})`}>
              {projects.map((project, idx) => {
                const rx = 90 + idx * 29;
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
                    strokeOpacity={isSelected ? 0.65 : 0.22}
                    strokeWidth={isSelected ? 1.6 : 1}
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
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16">
              <div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #FFF8C9 0%, #FFB020 42%, #EA580C 78%, #00F815 100%)",
                  boxShadow:
                    "0 0 38px rgba(255, 176, 32, 0.65), 0 0 72px rgba(0, 248, 21, 0.28)",
                }}
              />
              <span className="absolute -inset-2.5 animate-spin rounded-full border border-dashed border-[#00F815]/45 [animation-duration:18s]" />
            </div>
          </div>

          {/* Orbiting Project Planets */}
          {projects.map((project, idx) => {
            const rx = 90 + idx * 29;
            const ry = rx * 0.4;
            const speed = 0.34 - idx * 0.022;
            const angle = (INITIAL_ANGLES[idx] ?? idx * 2.15) + elapsedSec * speed;

            const xLocal = rx * Math.cos(angle);
            const yLocal = ry * Math.sin(angle);
            const xPx = CENTER_X + xLocal * COS_TILT - yLocal * SIN_TILT;
            const yPx = CENTER_Y + xLocal * SIN_TILT + yLocal * COS_TILT;

            const leftPct = (xPx / STAGE_W) * 100;
            const topPct = (yPx / STAGE_H) * 100;

            const depthSin = Math.sin(angle);
            const depthScale = 0.85 + 0.22 * ((depthSin + 1) / 2);
            const isSelected = idx === selectedIndex;
            const style = getPlanetStyle(project.category, idx);

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setIsHoveringPlanet(true)}
                onMouseLeave={() => setIsHoveringPlanet(false)}
                aria-label={`Select ${project.title}`}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  zIndex: isSelected ? 40 : depthSin >= 0 ? 30 : 10,
                  transform: `translate(-50%, -50%) scale(${isSelected ? 1.18 : depthScale})`,
                }}
                className="group/planet absolute flex cursor-pointer flex-col items-center focus:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-2 animate-pulse rounded-full border border-[#00F815] shadow-[0_0_14px_rgba(0,248,21,0.6)]"
                    />
                  ) : null}

                  {style.hasRing ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute h-3.5 w-11 -rotate-18 rounded-full border border-[#03E6F2]/70"
                    />
                  ) : null}

                  <span
                    className="block rounded-full transition-transform duration-200 group-hover/planet:scale-115"
                    style={{
                      width: `${style.size}px`,
                      height: `${style.size}px`,
                      background: style.gradient,
                      boxShadow: style.glow,
                    }}
                  />
                </span>

                <span
                  className={`mt-1.5 hidden rounded border px-1.5 py-0.5 font-mono text-[9px] whitespace-nowrap transition-colors sm:block ${
                    isSelected
                      ? "border-[#00F815] bg-[#010302]/95 font-semibold text-[#00F815]"
                      : "border-[#00F815]/25 bg-[#010302]/85 text-[#B8C4BE] group-hover/planet:border-[#03E6F2] group-hover/planet:text-[#03E6F2]"
                  }`}
                >
                  {SHORT_NAMES[project.id] ?? project.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Node Selector Pills for Mobile & Quick Jump */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`cursor-pointer border px-2 py-1 font-mono text-[10px] transition-colors ${
                idx === selectedIndex
                  ? "border-[#00F815] bg-[#00F815]/18 font-semibold text-[#00F815]"
                  : "border-[#00F815]/20 bg-[#010302] text-[#9AA29E] hover:border-[#03E6F2]/50 hover:text-[#F8F8F8]"
              }`}
            >
              {String(idx + 1).padStart(2, "0")}.{" "}
              {SHORT_NAMES[project.id] ?? project.title}
            </button>
          ))}
        </div>
      </HudCard>

      {/* Right: Live Selected Planet Project Details */}
      <HudCard
        label={`ORBIT_NODE_${String(selectedIndex + 1).padStart(2, "0")} // ${selectedProject.category}`}
        wrapperClassName="lg:col-span-5"
        className="flex flex-col justify-between"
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
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#03E6F2] uppercase">
                  ACTIVE_ORBITAL_TARGET
                </p>
                <h3 className="mt-1 font-mono text-xl font-bold text-[#00F815]">
                  {selectedProject.title}
                </h3>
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
                      <span className="font-mono text-[#00F815]">&gt;</span>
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
    </div>
  );
}
