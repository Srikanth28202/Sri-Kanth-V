"use client";

import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/data/portfolioData";

export function Testimonials() {
  return (
    <section
      id="collaborations"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-white py-20 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0F172A] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                Collaborations &amp; Endorsements
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
                Trusted by teams &amp; partners.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
              Feedback slots structured for client and team collaborations across web, analytics, and mentorship.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} className="h-full">
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-7 transition-colors duration-300 hover:border-[#1E3A5F]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-400/40">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#131C31] dark:text-[#38BDF8]">
                      <Quote className="h-4 w-4" strokeWidth={1.75} />
                    </span>

                    <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-0.5 font-mono text-[11px] font-medium text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#131C31] dark:text-[#38BDF8]">
                      {item.projectBadge}
                    </span>
                  </div>

                  <p className="mt-5 font-sans text-[16px] leading-[1.65] text-[#4B5563] dark:text-[#CBD5E1]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#E5E7EB] pt-4 dark:border-[#1E293B]">
                  <p className="font-serif text-lg leading-[1.2] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] text-[#6B7280] dark:text-[#94A3B8]">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
