"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/portfolioData";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-[#E5E7EB] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#3B5B6B] uppercase">
                Selected Work
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#111827] sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
              A curated selection of analytics dashboards, AI classrooms, and real-time voice systems.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B5B6B]/45 hover:shadow-[0_12px_30px_-20px_rgba(17,24,39,0.2)]">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl tracking-tight text-[#111827] transition-colors group-hover:text-[#3B5B6B]">
                      {project.title}
                    </h3>
                    {project.year && (
                      <span className="shrink-0 text-xs font-medium text-[#6B7280]">
                        {project.year}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] ring-1 ring-[#E5E7EB]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-[#E5E7EB] pt-4 text-xs font-medium">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#111827] transition-colors hover:text-[#3B5B6B]"
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#9CA3AF]">
                      <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>GitHub</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#3B5B6B] transition-colors hover:text-[#111827]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span
                      title="Live link placeholder"
                      className="inline-flex items-center gap-1 text-[#9CA3AF]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
