"use client";

import { Reveal } from "@/components/Reveal";
import { experience, journey, leadership } from "@/data/portfolioData";

export function Journey() {
  const timeline = [...experience, ...journey];

  return (
    <section id="journey" className="scroll-mt-20 border-b border-[#E5E7EB] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
              Experience & Journey
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
              Where I&apos;ve learned & contributed.
            </h2>
            <p className="mt-4 font-sans text-[16px] leading-[1.6] text-[#4B5563]">
              From undergraduate engineering in AI &amp; ML to building production web platforms, mentoring peers, and practicing analytics.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative ml-2 border-l border-[#E5E7EB] pl-7">
              {timeline.map((item, index) => {
                const isActive = item.period.toLowerCase().includes("ongoing");

                return (
                  <Reveal
                    key={item.id}
                    delay={index * 0.05}
                    className="relative pb-10 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 ${
                        isActive
                          ? "border-[#1E3A5F] bg-[#1E3A5F]"
                          : "border-[#1E3A5F] bg-[#FAF9F6]"
                      }`}
                    />

                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-serif text-xl leading-[1.05] tracking-[-0.02em] text-[#111827]">
                        {item.organization}
                      </h3>
                      <span className="font-mono text-[12px] font-medium text-[#6B7280]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1 font-sans text-sm font-medium text-[#1E3A5F]">
                      {item.role}
                    </p>

                    {item.summary && (
                      <p className="mt-2 font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                        {item.summary}
                      </p>
                    )}

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono text-[12px] text-[#4B5563]"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </ol>

            <Reveal delay={0.12} className="mt-12 border-t border-[#E5E7EB] pt-10">
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                Leadership & Milestones
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {leadership.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-5 transition-colors duration-200 hover:border-[#1E3A5F]/45"
                  >
                    <h3 className="font-serif text-lg leading-[1.05] tracking-[-0.02em] text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[12px] font-medium text-[#1E3A5F]">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#4B5563]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
