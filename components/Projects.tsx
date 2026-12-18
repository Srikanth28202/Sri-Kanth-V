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
      className="relative scroll-mt-20 border-b border-[#E5E7EB]/70 bg-[#FAF9F6] py-20 lg:py-24"
    >
      {/* Ultra-faint dot texture behind header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-40 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_100%)]"
        style={{
          backgroundImage: "radial-gradient(#D1D5DB 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                Selected Work
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[16px] leading-[1.6] text-[#4B5563]">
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
                  className={`rounded-full px-4 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] transition-all duration-200 ${
                    isActive
                      ? "bg-[#1E3A5F] text-white"
                      : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1E3A5F]/50 hover:text-[#111827]"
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
                className="group flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A5F]/40 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-1 cursor-pointer flex-col text-left focus:outline-none"
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#1E3A5F] uppercase">
                      {project.categories.join(" · ")}
                    </span>
                    {project.status && (
                      <span className="shrink-0 rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E3A5F]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-serif text-2xl leading-[1.2] tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#1E3A5F]">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 font-sans text-[15px] leading-[1.6] text-[#4B5563]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#FAF9F6] px-2.5 py-1 font-mono text-[12px] font-medium text-[#4B5563] ring-1 ring-[#E5E7EB]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4 font-mono text-[12px] font-medium">
                  <div className="flex items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1E3A5F] transition-colors hover:text-[#111827]"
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
                        className="inline-flex items-center gap-1.5 text-[#111827] transition-colors hover:text-[#1E3A5F]"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto cursor-pointer text-[#4B5563] transition-colors hover:text-[#111827]"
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
              className="cursor-pointer rounded-full border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#111827] transition-all hover:border-[#1E3A5F] hover:text-[#1E3A5F]"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/35 p-4 backdrop-blur-[2px] sm:p-6"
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
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 shadow-[0_24px_60px_-24px_rgba(17,24,39,0.3)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                      {selectedProject.categories.join(" · ")}
                    </p>
                    {selectedProject.status && (
                      <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E3A5F]">
                        {selectedProject.status}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1E3A5F]/50 hover:text-[#111827]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-white p-5">
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                  Overview
                </p>
                <p className="mt-2 font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.highlights.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-sans text-[16px] leading-[1.6] text-[#4B5563]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#1E3A5F]"
                          strokeWidth={1.75}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                  Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[12px] font-medium text-[#111827]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2 font-mono text-[12px] font-medium text-white transition-colors hover:bg-[#1E3A5F]"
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
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 font-mono text-[12px] font-medium text-[#1E3A5F] transition-colors hover:border-[#1E3A5F] hover:text-[#111827]"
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
