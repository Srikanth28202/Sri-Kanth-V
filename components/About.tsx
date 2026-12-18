"use client";

import { Reveal } from "@/components/Reveal";
import { siteProfile, skills } from "@/data/portfolioData";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-[#E5E7EB] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#3B5B6B] uppercase">
                About & Core Focus
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
                Clarity through data & thoughtful engineering.
              </h2>
              <p className="mt-5 font-serif text-xl italic leading-[1.2] tracking-[-0.02em] text-[#4B5563]">
                &ldquo;{siteProfile.motto}&rdquo;
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-4 font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                {siteProfile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#E5E7EB] pt-6">
                <p className="mb-3.5 font-mono text-[12px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
                  Core Toolkit
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.02em] text-[#111827] transition-colors duration-200 hover:border-[#3B5B6B]/50 hover:text-[#3B5B6B]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
