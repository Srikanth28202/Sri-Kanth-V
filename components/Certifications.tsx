"use client";

import { Award, ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { certifications } from "@/data/portfolioData";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-[#E5E7EB] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#3B5B6B] uppercase">
                Credentials
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#111827] sm:text-4xl">
                Certifications
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
              Structured learning milestones and verified credentials, updated as new certifications are completed.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const isUpcoming = cert.status === "upcoming";

            return (
              <Reveal key={cert.id} delay={index * 0.06} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between rounded-xl p-6 transition-colors duration-200 ${
                    isUpcoming
                      ? "border border-dashed border-[#D1D5DB] bg-[#FAF9F6]"
                      : "border border-[#E5E7EB] bg-white hover:border-[#3B5B6B]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isUpcoming
                            ? "border-[#E5E7EB] bg-white text-[#6B7280]"
                            : "border-[#E5E7EB] bg-[#FAF9F6] text-[#3B5B6B]"
                        }`}
                      >
                        {isUpcoming ? (
                          <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Award className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>

                      <span className="text-xs font-medium text-[#6B7280]">
                        {cert.date}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-serif text-xl leading-snug ${
                        isUpcoming ? "text-[#4B5563]" : "text-[#111827]"
                      }`}
                    >
                      {cert.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#3B5B6B]">
                      {cert.issuer}
                    </p>

                    {cert.note && (
                      <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                        {cert.note}
                      </p>
                    )}
                  </div>

                  {cert.credentialUrl && (
                    <div className="mt-5 border-t border-[#E5E7EB] pt-3.5">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#3B5B6B] transition-colors hover:text-[#111827]"
                      >
                        <span>View Credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
