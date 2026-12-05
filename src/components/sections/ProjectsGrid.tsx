"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  ExternalLink,
  FolderOpen,
  LayoutGrid,
  Orbit,
  X,
} from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";
import { MatrixRain } from "@/components/canvas/MatrixRain";
import { ProjectsSolarSystem } from "@/components/sections/ProjectsSolarSystem";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "ERP & Full-Stack",
  "SQA & Security",
  "AI / ML & Data",
  "Frontend & UI",
];

export function ProjectsGrid() {
  const [viewMode, setViewMode] = useState<"orbit" | "grid">("orbit");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              03 · Projects
            </p>
            <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              Software &amp; SQA Projects
            </h2>
          </div>

          {/* Sliding layoutId View Mode Toggle */}
          <div className="inline-flex w-fit items-center border border-slate-700 bg-[#0D1318] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              className={`relative inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 transition-colors ${
                viewMode === "orbit"
                  ? "font-semibold text-emerald-300"
                  : "text-slate-300 hover:text-slate-100"
              }`}
            >
              {viewMode === "orbit" ? (
                <motion.span
                  layoutId="projects-view-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-emerald-500/20"
                />
              ) : null}
              <Orbit className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Orbit View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`relative inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 transition-colors ${
                viewMode === "grid"
                  ? "font-semibold text-emerald-300"
                  : "text-slate-300 hover:text-slate-100"
              }`}
            >
              {viewMode === "grid" ? (
                <motion.span
                  layoutId="projects-view-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-emerald-500/20"
                />
              ) : null}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Grid View</span>
            </button>
          </div>
        </div>
      </ScrollReveal>

      {viewMode === "grid" ? (
        <div className="mb-6 flex flex-wrap items-center gap-2 border-y border-slate-800 bg-[#05080B]/90 py-3">
          <span className="mr-1 font-mono text-xs text-cyan-300">Filter:</span>
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "border-emerald-400/70 font-semibold text-emerald-300"
                    : "border-slate-700 bg-[#0D1318] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-emerald-500/15"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {viewMode === "orbit" ? (
          <motion.div
            key="orbit-mode"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
          >
            <ProjectsSolarSystem onInspectProject={setSelectedProject} />
          </motion.div>
        ) : (
          <motion.div
            key="grid-mode"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                  className="flex min-w-0"
                >
                  <HudCard
                    label={project.category}
                    wrapperClassName="w-full"
                    onClick={() => setSelectedProject(project)}
                    className="flex cursor-pointer flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans text-lg font-semibold text-slate-100 transition-colors group-hover:text-emerald-300">
                          {project.title}
                        </h3>
                        <FolderOpen className="mt-1 h-4 w-4 shrink-0 text-cyan-400/70 transition-colors group-hover:text-emerald-300" />
                      </div>

                      <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm text-slate-300">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-cyan-400">&gt;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-xs border border-slate-700/85 bg-[#060B0F] px-2.5 py-1 font-sans text-xs font-medium text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3.5 font-sans text-xs sm:flex-nowrap">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-emerald-400/50 bg-emerald-500/12 px-2.5 py-1.5 font-semibold text-emerald-300 transition-all hover:bg-emerald-500/22"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                              Repository
                            </a>
                          ) : null}
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-cyan-400/50 bg-cyan-500/12 px-2.5 py-1.5 font-semibold text-cyan-300 transition-all hover:bg-cyan-500/22"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="shrink-0 cursor-pointer whitespace-nowrap border border-slate-700 bg-[#060B0F] px-2.5 py-1.5 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </HudCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {selectedProject ? (
                <motion.div
                  key="project-inspector-backdrop"
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedProject.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-[#05080B]/85 p-4"
                >
                  <MatrixRain className="z-0 opacity-40" />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto"
                  >
                    <HudCard
                      label={selectedProject.category}
                      className="space-y-5 border-slate-600 bg-[#0D1318] shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-sans text-xl font-bold text-slate-100 sm:text-2xl">
                            {selectedProject.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-cyan-300">
                            {selectedProject.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          aria-label="Close project details"
                          className="cursor-pointer border border-slate-700 bg-[#060B0F] p-1.5 text-slate-300 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="text-[15px] leading-relaxed text-slate-200 sm:text-base">
                        {selectedProject.description}
                      </p>

                      <div className="border border-slate-800 bg-[#060B0F] p-4">
                        <p className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                          Key Highlights
                        </p>
                        <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
                          {selectedProject.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="font-mono text-emerald-400">
                                &gt;
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((tech) => (
                          <span
                            key={tech}
                            className="border border-slate-700 bg-[#060B0F] px-3 py-1 font-sans text-xs font-medium text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4 font-sans text-xs">
                        {selectedProject.githubUrl ? (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-emerald-400/55 bg-emerald-500/15 px-4 py-2 font-semibold text-emerald-300 transition-all hover:bg-emerald-500/25"
                          >
                            <Code2 className="h-4 w-4" />
                            View Repository
                          </a>
                        ) : null}
                        {selectedProject.liveUrl ? (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-cyan-400/55 bg-cyan-500/15 px-4 py-2 font-semibold text-cyan-300 transition-all hover:bg-cyan-500/25"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Open Live Demo
                          </a>
                        ) : null}
                      </div>
                    </HudCard>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
}
