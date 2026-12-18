"use client";

import { Award, Briefcase, GraduationCap, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  experience,
  journey,
  leadership,
  type LeadershipItem,
} from "@/data/portfolioData";

function LeadershipIcon({ icon }: { icon: LeadershipItem["icon"] }) {
  const iconClass = "h-4 w-4 text-[#1E3A5F]";

  switch (icon) {
    case "users":
      return <Users className={iconClass} strokeWidth={1.75} />;
    case "briefcase":
      return <Briefcase className={iconClass} strokeWidth={1.75} />;
    case "graduation":
      return <GraduationCap className={iconClass} strokeWidth={1.75} />;
    case "award":
      return <Award className={iconClass} strokeWidth={1.75} />;
  }
}

export function Journey() {
  const timeline = [...experience, ...journey];

  return (
    <section
      id="journey"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none sm:text-3xl"
                >
                  03
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                  Experience &amp; Journey
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
                Where I&apos;ve learned &amp; contributed.
              </h2>
            </div>
            <p className="max-w-md font-sans text-[16px] leading-[1.6] text-[#4B5563]">
              Undergraduate engineering in AI &amp; ML paired with internships, production web delivery, and campus leadership.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Experience & Education Vertical Timeline */}
          <div className="lg:col-span-7">
            <p className="mb-6 font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
              Experience &amp; Education
            </p>

            <ol className="relative border-l border-[#E5E7EB]">
              {timeline.map((item, index) => {
                const isActive = item.period.toLowerCase().includes("ongoing");
                const isEducation = item.category === "education";

                return (
                  <Reveal
                    key={item.id}
                    delay={index * 0.04}
                    className="relative pb-5 pl-7 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#1E3A5F] ${
                        isActive ? "bg-[#1E3A5F]" : "bg-white"
                      }`}
                    />

                    <div className="group relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-300 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[#1E3A5F] before:opacity-0 before:transition-opacity before:duration-300 hover:border-[#1E3A5F]/40 hover:shadow-sm hover:before:opacity-100">
                      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] text-[#1E3A5F]">
                            {isEducation ? (
                              <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                            ) : (
                              <Briefcase className="h-4 w-4" strokeWidth={1.75} />
                            )}
                          </span>
                          <div>
                            <h3 className="font-serif text-xl leading-[1.15] tracking-[-0.02em] text-[#111827]">
                              {item.organization}
                            </h3>
                            <p className="mt-1 font-sans text-sm font-medium text-[#1E3A5F]">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex w-fit shrink-0 rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#1E3A5F] uppercase">
                          {item.period}
                        </span>
                      </div>

                      {item.summary && (
                        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#4B5563]">
                          {item.summary}
                        </p>
                      )}

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="rounded-md border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[12px] text-[#4B5563]"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* Right Column: Leadership & Milestones Cards */}
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
              Leadership &amp; Milestones
            </p>

            <div className="space-y-4">
              {leadership.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.05}>
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1E3A5F]/40 hover:shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAF9F6]">
                        <LeadershipIcon icon={item.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-lg leading-[1.2] tracking-[-0.02em] text-[#111827]">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.04em] text-[#1E3A5F] uppercase">
                          {item.organization}
                        </p>
                        <p className="mt-2 font-sans text-sm leading-[1.6] text-[#4B5563]">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
