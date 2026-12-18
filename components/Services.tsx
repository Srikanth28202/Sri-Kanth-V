"use client";

import { BarChart3, BrainCircuit, Code2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { services, type ServiceItem } from "@/data/portfolioData";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const iconClass = "h-5 w-5 text-[#1E3A5F] dark:text-[#38BDF8]";

  switch (icon) {
    case "ai":
      return <BrainCircuit className={iconClass} strokeWidth={1.75} />;
    case "analytics":
      return <BarChart3 className={iconClass} strokeWidth={1.75} />;
    case "web":
      return <Code2 className={iconClass} strokeWidth={1.75} />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-white py-20 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0F172A] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none dark:text-[#38BDF8]/30 sm:text-3xl"
                >
                  02
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                  Capabilities
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
                Featured Services
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
              Focused engineering and analytical deliverables for startups, organizations, and product teams.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A5F]/40 hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-400/40 dark:hover:shadow-[0_14px_34px_-18px_rgba(0,0,0,0.7)]">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] dark:border-[#1E293B] dark:bg-[#131C31]">
                    <ServiceIcon icon={service.icon} />
                  </span>

                  <h3 className="mt-5 font-serif text-2xl leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC]">
                    {service.title}
                  </h3>

                  <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-4 dark:border-[#1E293B]">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4B5563] dark:border-[#1E293B] dark:bg-[#131C31] dark:text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
