"use client";

import { Reveal } from "@/components/Reveal";
import { currentFocusItems, siteProfile, skillGroups } from "@/data/portfolioData";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Section Number, Heading, Motto & Bio */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none sm:text-3xl"
                >
                  01
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                  About &amp; Core Focus
                </p>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
                Clarity through data &amp; thoughtful engineering.
              </h2>
              <p className="mt-4 font-serif text-xl italic leading-[1.2] tracking-[-0.02em] text-[#1E3A5F]">
                &ldquo;{siteProfile.motto}&rdquo;
              </p>

              <div className="mt-6 space-y-4 font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                {siteProfile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Right Column: Core Toolkit Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                  <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                    Core Toolkit
                  </p>
                  <span className="font-mono text-[11px] text-[#6B7280]">
                    AI · BI · Full-Stack
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {skillGroups.map((group) => (
                    <div
                      key={group.label}
                      className="border-b border-[#E5E7EB]/70 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                        {group.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[12px] font-medium text-[#111827] transition-colors duration-200 hover:border-[#1E3A5F]/50 hover:text-[#1E3A5F]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Currently Building / Learning 3-Column Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {currentFocusItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors duration-200 hover:border-[#1E3A5F]/40"
              >
                <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 font-sans text-sm font-medium text-[#111827]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
