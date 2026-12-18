"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";

function ProjectHeaderPreview({ project }: { project: ProjectItem }) {
  if (project.previewType === "browser") {
    const label = project.previewLabel || project.title;

    return (
      <div
        aria-hidden="true"
        className="flex h-28 w-full flex-col justify-between border-b border-[#E5E7EB] bg-[#F8FAFC] p-3.5 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#131C31]"
      >
        <div className="flex items-center justify-between rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0F172A]">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569]" />
          </div>
          <span className="truncate font-mono text-[10px] font-medium text-[#6B7280] dark:text-[#94A3B8]">
            {label}
          </span>
          <span className="w-4" />
        </div>

        <div className="space-y-1.5 px-1">
          <div className="h-2 w-2/3 rounded-full bg-[#1E3A5F]/15 dark:bg-[#38BDF8]/20" />
          <div className="grid grid-cols-3 gap-2 pt-0.5">
            <div className="h-6 rounded border border-[#E5E7EB] bg-white/90 dark:border-[#1E293B] dark:bg-[#0F172A]/80" />
            <div className="h-6 rounded border border-[#E5E7EB] bg-white/90 dark:border-[#1E293B] dark:bg-[#0F172A]/80" />
            <div className="h-6 rounded border border-[#E5E7EB] bg-white/90 dark:border-[#1E293B] dark:bg-[#0F172A]/80" />
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === "bars") {
    return (
      <div
        aria-hidden="true"
        className="flex h-28 w-full items-end justify-center border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 pb-4 pt-5 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#131C31]"
      >
        <svg
          viewBox="0 0 240 68"
          className="h-full w-full text-[#1E3A5F]/20 dark:text-[#38BDF8]/25"
          fill="none"
        >
          <line x1="8" y1="62" x2="232" y2="62" stroke="currentColor" strokeWidth="1" />
          <rect x="24" y="34" width="22" height="28" rx="3" fill="currentColor" />
          <rect x="60" y="20" width="22" height="42" rx="3" fill="currentColor" />
          <rect x="96" y="28" width="22" height="34" rx="3" fill="currentColor" />
          <rect x="132" y="12" width="22" height="50" rx="3" fill="currentColor" />
          <rect x="168" y="24" width="22" height="38" rx="3" fill="currentColor" />
          <rect x="204" y="8" width="22" height="54" rx="3" fill="currentColor" />
        </svg>
      </div>
    );
  }

  if (project.previewType === "nodes") {
    return (
      <div
        aria-hidden="true"
        className="flex h-28 w-full items-center justify-center border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 py-4 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#131C31]"
      >
        <svg
          viewBox="0 0 240 72"
          className="h-full w-full text-[#1E3A5F]/20 dark:text-[#38BDF8]/25"
          fill="none"
        >
          <path
            d="M28 36 L88 16 L152 24 L212 36 M28 36 L88 56 L152 48 L212 36 M88 16 L152 48 M88 56 L152 24"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="28" cy="36" r="5" fill="currentColor" />
          <circle cx="88" cy="16" r="5" fill="currentColor" />
          <circle cx="88" cy="56" r="5" fill="currentColor" />
          <circle cx="152" cy="24" r="5" fill="currentColor" />
          <circle cx="152" cy="48" r="5" fill="currentColor" />
          <circle cx="212" cy="36" r="6" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-28 w-full items-center justify-center border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 py-4 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#131C31]"
    >
      <svg
        viewBox="0 0 240 68"
        className="h-full w-full text-[#1E3A5F]/20 dark:text-[#38BDF8]/25"
        fill="none"
      >
        <path
          d="M8 52 C42 48, 56 26, 88 30 C120 34, 134 16, 168 20 C194 23, 210 10, 232 12"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M8 52 C42 48, 56 26, 88 30 C120 34, 134 16, 168 20 C194 23, 210 10, 232 12 L232 62 L8 62 Z"
          fill="currentColor"
          fillOpacity="0.25"
        />
        <circle cx="88" cy="30" r="3.5" fill="currentColor" />
        <circle cx="168" cy="20" r="3.5" fill="currentColor" />
        <circle cx="232" cy="12" r="4" fill="currentColor" />
      </svg>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(activeCategory));

  const isAllCategory = activeCategory === "All";
  const hasMoreProjects = isAllCategory && filteredProjects.length > 5;
  const visibleProjects =
    hasMoreProjects && !showAll ? filteredProjects.slice(0, 5) : filteredProjects;

  const handleToggleShowAll = () => {
    if (showAll) {
      setShowAll(false);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setShowAll(true);
    }
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-20 border-b border-[#E5E7EB]/80 bg-[#FAF9F6] py-20 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0B1120] lg:py-24"
    >
      {/* Ultra-faint dot texture behind header */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-56 opacity-40 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none dark:text-[#38BDF8]/30 sm:text-3xl"
                >
                  03
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                  Selected Work
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
              Applied AI &amp; ML systems, full-stack web platforms, and Power BI &amp; forecasting analytics.
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] transition-all duration-200 ${
                    isActive
                      ? "bg-[#1E3A5F] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]"
                      : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1E3A5F]/50 hover:text-[#111827] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#F8FAFC]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A5F]/40 hover:shadow-md dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#38BDF8]/40 dark:hover:shadow-[0_14px_34px_-18px_rgba(0,0,0,0.7)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-1 cursor-pointer flex-col text-left focus:outline-none"
                >
                  <ProjectHeaderPreview project={project} />

                  <div className="flex flex-1 flex-col p-6 pb-4">
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                        {project.categories.join(" · ")}
                      </span>
                      {project.status && (
                        <span className="shrink-0 rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#131C31] dark:text-[#38BDF8]">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl leading-[1.2] tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#1E3A5F] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                      {project.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 font-sans text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#FAF9F6] px-2.5 py-1 font-mono text-[12px] font-medium text-[#4B5563] ring-1 ring-[#E5E7EB] dark:bg-[#131C31] dark:text-[#94A3B8] dark:ring-[#1E293B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>

                <div className="mt-auto px-6 pb-5 pt-2">
                  <div className="flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4 font-mono text-[12px] font-medium dark:border-[#1E293B]">
                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1E3A5F] transition-colors hover:text-[#111827] dark:text-[#38BDF8] dark:hover:text-[#F8FAFC]"
                        >
                          <span>Visit Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#111827] transition-colors hover:text-[#1E3A5F] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto cursor-pointer text-[#4B5563] transition-colors hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMoreProjects && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="cursor-pointer rounded-full border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#111827] transition-all hover:border-[#1E3A5F] hover:text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              {showAll ? "Show Less" : `View All Projects (${projects.length})`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/35 p-4 backdrop-blur-[2px] dark:bg-black/65 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 shadow-[0_24px_60px_-24px_rgba(17,24,39,0.3)] transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0F172A] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                      {selectedProject.categories.join(" · ")}
                    </p>
                    {selectedProject.status && (
                      <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#38BDF8]">
                        {selectedProject.status}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1E3A5F]/50 hover:text-[#111827] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-white p-5 dark:border-[#1E293B] dark:bg-[#111827]">
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase dark:text-[#94A3B8]">
                  Overview
                </p>
                <p className="mt-2 font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.highlights.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase dark:text-[#94A3B8]">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#1E3A5F] dark:text-[#38BDF8]"
                          strokeWidth={1.75}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase dark:text-[#94A3B8]">
                  Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[12px] font-medium text-[#111827] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-5 dark:border-[#1E293B]">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 font-mono text-[12px] font-medium text-white transition-colors hover:bg-[#1E3A5F] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#7DD3FC]"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  )}

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 font-mono text-[12px] font-medium text-[#1E3A5F] transition-colors hover:border-[#1E3A5F] hover:text-[#111827] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#38BDF8] dark:hover:border-[#38BDF8] dark:hover:text-[#F8FAFC]"
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
