"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
          <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
            04 // FEATURED_DEPLOYMENTS
          </p>
          <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
            Software &amp; SQA Projects
          </h2>
        </div>

        <div className="inline-flex w-fit items-center border border-[#00F815]/35 bg-[#070D0A] p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setViewMode("orbit")}
            className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 transition-colors ${
              viewMode === "orbit"
                ? "bg-[#00F815]/20 font-semibold text-[#00F815]"
                : "text-[#9AA29E] hover:text-[#F8F8F8]"
            }`}
          >
            <Orbit className="h-3.5 w-3.5" />
            ORBITAL_VIEW
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 transition-colors ${
              viewMode === "grid"
                ? "bg-[#00F815]/20 font-semibold text-[#00F815]"
                : "text-[#9AA29E] hover:text-[#F8F8F8]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            FOLDER_GRID
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="mb-6 flex flex-wrap items-center gap-2 border-y border-[#00F815]/15 bg-[#010302]/85 py-3">
          <span className="mr-1 font-mono text-[11px] text-[#03E6F2]">
            FILTER:
          </span>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                activeCategory === category
                  ? "border-[#00F815] bg-[#00F815]/20 font-semibold text-[#00F815] shadow-[0_0_12px_rgba(0,248,21,0.2)]"
                  : "border-[#00F815]/25 bg-[#070D0A]/95 text-[#B8C4BE] hover:border-[#03E6F2]/60 hover:text-[#F8F8F8]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      {viewMode === "orbit" ? (
        <ProjectsSolarSystem onInspectProject={setSelectedProject} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <HudCard
            key={project.id}
            label={project.category}
            onClick={() => setSelectedProject(project)}
            className="flex cursor-pointer flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-mono text-lg font-semibold text-[#F8F8F8] transition-colors group-hover:text-[#00F815]">
                  {project.title}
                </h3>
                <FolderOpen className="mt-1 h-4 w-4 shrink-0 text-[#03E6F2]/70 transition-colors group-hover:text-[#00F815]" />
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#B8C4BE]">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-[#9AA29E]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#00F815]">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#03E6F2]/25 bg-[#010302] px-2 py-0.5 font-mono text-[11px] text-[#03E6F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#00F815]/15 pt-3.5 font-mono text-[10px] sm:flex-nowrap sm:text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border border-[#00F815]/55 bg-[#00F815]/12 px-2 py-1.5 font-semibold text-[#00F815] transition-all hover:bg-[#00F815]/25 hover:shadow-[0_0_12px_rgba(0,248,21,0.3)]"
                    >
                      <Code2 className="h-3 w-3" />
                      REPOSITORY
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border border-[#03E6F2]/55 bg-[#03E6F2]/12 px-2 py-1.5 font-semibold text-[#03E6F2] transition-all hover:bg-[#03E6F2]/25 hover:shadow-[0_0_12px_rgba(3,230,242,0.3)]"
                    >
                      <ExternalLink className="h-3 w-3" />
                      LIVE_DEMO
                    </a>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="shrink-0 cursor-pointer whitespace-nowrap border border-[#00F815]/30 bg-[#010302] px-2 py-1.5 text-[#B8C4BE] transition-colors hover:border-[#00F815]/70 hover:text-[#00F815]"
                >
                  OPEN_DIR
                </button>
              </div>
            </div>
          </HudCard>
        ))}
        </div>
      )}

      {selectedProject && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#010302]/82 p-4"
            >
              <MatrixRain className="z-0 opacity-75" />
              <div
                data-lenis-prevent
                onClick={(e) => e.stopPropagation()}
                className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto"
              >
                <HudCard
                  label={`PROJECT_INSPECTOR // ${selectedProject.category}`}
                  className="space-y-5 border-[#00F815]/70 bg-[#070D0A]/94 shadow-[0_0_40px_rgba(0,248,21,0.22)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-mono text-xl font-bold text-[#00F815]">
                        {selectedProject.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#03E6F2]">
                        CATEGORY: {selectedProject.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="cursor-pointer border border-[#00F815]/35 bg-[#010302] p-1.5 text-[#9AA29E] transition-colors hover:border-[#00F815] hover:text-[#00F815]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-[#D0DBD5]">
                    {selectedProject.description}
                  </p>

                  <div className="border border-[#00F815]/20 bg-[#010302]/95 p-4">
                    <p className="mb-2 font-mono text-xs tracking-wider text-[#03E6F2] uppercase">
                      KEY_IMPLEMENTATION_HIGHLIGHTS
                    </p>
                    <ul className="space-y-2 text-sm text-[#B8C4BE]">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="font-mono text-[#00F815]">&gt;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#03E6F2]/35 bg-[#010302] px-2.5 py-1 font-mono text-xs text-[#03E6F2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#00F815]/20 pt-4 font-mono text-xs">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-[#00F815]/60 bg-[#00F815]/15 px-4 py-2 font-semibold text-[#00F815] transition-all hover:bg-[#00F815]/25 hover:shadow-[0_0_16px_rgba(0,248,21,0.3)]"
                      >
                        <Code2 className="h-4 w-4" />
                        VIEW REPOSITORY
                      </a>
                    ) : null}
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-[#03E6F2]/60 bg-[#03E6F2]/15 px-4 py-2 font-semibold text-[#03E6F2] transition-all hover:bg-[#03E6F2]/25 hover:shadow-[0_0_16px_rgba(3,230,242,0.3)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        OPEN LIVE DEMO
                      </a>
                    ) : null}
                  </div>
                </HudCard>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
