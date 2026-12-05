"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { motion, type PanInfo } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Medal, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export function AchievementsSection() {
  const items = portfolioData.achievements;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [spread, setSpread] = useState({ near: 275, far: 455 });

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSpread({ near: 115, far: 185 });
      } else if (w < 1024) {
        setSpread({ near: 190, far: 310 });
      } else if (w < 1280) {
        setSpread({ near: 235, far: 385 });
      } else {
        setSpread({ near: 280, far: 460 });
      }
    };
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="achievements"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="inline-block self-start rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              07 · Honors
            </p>
            <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              Achievements
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-md border border-slate-700/80 bg-[#0D1318] px-3 py-1.5 font-mono text-xs text-slate-300 sm:self-auto">
            <span className="text-emerald-300">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-slate-500">/</span>
            <span>{String(total).padStart(2, "0")}</span>
            <span className="ml-1 hidden text-slate-400 sm:inline">
              · Drag or click cards
            </span>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Achievements coverflow carousel"
          className="relative w-full overflow-hidden py-4 focus:outline-none"
        >
          {/* Subtle floor glow underneath active center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/8 blur-3xl"
          />

          {/* Full-width 3D Perspective Stage */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            className="relative mx-auto flex h-[340px] w-full cursor-grab items-center justify-center active:cursor-grabbing sm:h-[360px]"
            style={{ perspective: 1400, transformStyle: "preserve-3d" }}
          >
            {items.map((item, idx) => {
              const offset = getCircularOffset(idx, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isInternational = item.category.includes("International");
              const isCourse =
                item.category.includes("Course") ||
                item.category.includes("Certification");
              const Icon = isInternational
                ? Trophy
                : isCourse
                  ? Award
                  : Medal;

              const rotateY = offset === 0 ? 0 : offset > 0 ? -34 : 34;
              const translateX =
                absOffset === 0
                  ? 0
                  : Math.sign(offset) * (absOffset === 1 ? spread.near : spread.far);
              const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -115 : -230;
              const scale =
                absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.72;
              const opacity =
                absOffset > 2 ? 0 : absOffset === 2 ? 0.56 : absOffset === 1 ? 0.9 : 1;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: 30 - absOffset * 10,
                    transformStyle: "preserve-3d",
                  }}
                  className={`absolute w-[calc(100%-3rem)] max-w-[330px] sm:w-[420px] sm:max-w-none md:w-[470px] lg:w-[520px] ${
                    isCenter ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <HudCard
                    label={item.category}
                    wrapperClassName="w-full select-none"
                    className={
                      isCenter
                        ? "border-emerald-400/55 shadow-[0_22px_52px_rgba(0,0,0,0.68),0_0_26px_rgba(16,185,129,0.12)] sm:p-7"
                        : "opacity-95 hover:opacity-100 sm:p-6"
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Icon
                        className={`h-6 w-6 shrink-0 ${
                          isInternational ? "text-emerald-400" : "text-cyan-400"
                        }`}
                      />
                      <span className="rounded-sm border border-slate-700/80 bg-[#060B0F] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-sans text-lg font-semibold text-slate-100 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-cyan-300 sm:text-[13px]">
                      {item.venue}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-200 sm:text-base">
                      {item.summary}
                    </p>
                  </HudCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Carousel Controls */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous achievement"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-700/85 bg-[#0D1318] text-slate-200 transition-colors hover:border-emerald-400/70 hover:text-emerald-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show achievement ${idx + 1}: ${item.title}`}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-gradient-to-r from-emerald-400 to-cyan-400"
                        : "w-2 bg-slate-700 hover:bg-slate-500"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next achievement"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-700/85 bg-[#0D1318] text-slate-200 transition-colors hover:border-emerald-400/70 hover:text-emerald-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
