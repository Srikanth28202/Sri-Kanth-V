"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/data/portfolioData";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-[#FAF9F6] py-20 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0B1120] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none dark:text-[#38BDF8]/30 sm:text-3xl"
              >
                06
              </span>
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase dark:text-[#38BDF8]">
                FAQ
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
              Quick answers for recruiters, hiring managers, and freelance clients.
            </p>
          </Reveal>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openId === faq.id;

              return (
                <Reveal key={faq.id} delay={index * 0.04}>
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-colors duration-300 hover:border-[#1E3A5F]/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-400/40">
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                    >
                      <span className="font-serif text-xl leading-[1.2] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC]">
                        {faq.question}
                      </span>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#131C31] dark:text-[#38BDF8]">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E5E7EB]/70 px-6 pb-5 pt-4 dark:border-[#1E293B]">
                            <p className="font-sans text-[15px] leading-[1.65] text-[#4B5563] dark:text-[#94A3B8]">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
