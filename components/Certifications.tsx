"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Download,
  ExternalLink,
  FileText,
  Sparkles,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { certifications, type CertificationItem } from "@/data/portfolioData";

export function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const hasMoreCertifications = certifications.length > 5;
  const visibleCertifications =
    hasMoreCertifications && !showAll ? certifications.slice(0, 5) : certifications;

  const handleToggleShowAll = () => {
    if (showAll) {
      setShowAll(false);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setShowAll(true);
    }
  };

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  const encodedSelectedPath = selectedCert?.filePath
    ? encodeURI(selectedCert.filePath)
    : "";

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative scroll-mt-20 border-b border-[#E5E7EB]/80 bg-[#FAF9F6] py-20 lg:py-24"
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
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none sm:text-3xl"
                >
                  04
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                  Credentials
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-4xl">
                Certifications
              </h2>
            </div>
            <p className="max-w-sm font-sans text-[16px] leading-[1.6] text-[#4B5563]">
              Verified coursework across AI/ML, Python, cloud computing, networking, and cybersecurity. Select any credential to preview.
            </p>
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCertifications.map((cert, index) => {
              const isUpcoming = cert.status === "upcoming";
              const isInteractive = Boolean(cert.filePath) && !isUpcoming;

              if (isUpcoming) {
                return (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.35,
                      delay: index < 5 ? Math.min(index * 0.04, 0.2) : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-[#D1D5DB] bg-[#FAF9F6] p-5">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280]">
                            <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <span className="font-mono text-[12px] font-medium text-[#6B7280]">
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-4 font-serif text-xl leading-[1.05] tracking-[-0.02em] text-[#4B5563]">
                          {cert.title}
                        </h3>

                        <p className="mt-1.5 font-mono text-[12px] font-medium text-[#1E3A5F]">
                          {cert.issuer}
                        </p>

                        {cert.note && (
                          <p className="mt-3 font-sans text-sm leading-[1.6] text-[#6B7280]">
                            {cert.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              }

              const isImage = cert.fileType === "image" && Boolean(cert.filePath);

              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.35,
                    delay: index < 5 ? Math.min(index * 0.04, 0.2) : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <button
                    type="button"
                    disabled={!isInteractive}
                    onClick={() => isInteractive && setSelectedCert(cert)}
                    className="group flex h-full w-full cursor-pointer flex-col rounded-xl border border-[#E5E7EB] bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A5F]/40 hover:shadow-md disabled:cursor-default disabled:hover:translate-y-0"
                  >
                    <div className="w-full flex-1">
                      {isImage && cert.filePath ? (
                        <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FAF9F6]">
                          <Image
                            src={encodeURI(cert.filePath)}
                            alt={cert.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 320px"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] text-[#1E3A5F]">
                              {cert.fileType === "pdf" ? (
                                <FileText className="h-4 w-4" strokeWidth={1.75} />
                              ) : (
                                <Award className="h-4 w-4" strokeWidth={1.75} />
                              )}
                            </span>
                            {cert.fileType === "pdf" && (
                              <span className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[12px] font-medium text-[#4B5563]">
                                PDF Certificate
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[12px] font-medium text-[#6B7280]">
                            {cert.date}
                          </span>
                        </div>
                      )}

                      {isImage && (
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[12px] font-medium text-[#4B5563]">
                            Certificate
                          </span>
                          <span className="font-mono text-[12px] font-medium text-[#6B7280]">
                            {cert.date}
                          </span>
                        </div>
                      )}

                      <h3 className="mt-4 font-serif text-xl leading-[1.05] tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#1E3A5F]">
                        {cert.title}
                      </h3>

                      <p className="mt-1.5 font-mono text-[12px] font-medium text-[#1E3A5F]">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="mt-auto w-full pt-5">
                      <div className="flex w-full items-center justify-between border-t border-[#E5E7EB] pt-3.5 text-xs font-medium text-[#4B5563]">
                        <span className="transition-colors group-hover:text-[#111827]">
                          Preview Certificate
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#1E3A5F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {hasMoreCertifications && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="cursor-pointer rounded-full border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#111827] transition-all hover:border-[#1E3A5F] hover:text-[#1E3A5F]"
            >
              {showAll
                ? "Show Less"
                : `View All Certifications (${certifications.length})`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedCert && selectedCert.filePath && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 p-4 backdrop-blur-[2px] sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] shadow-[0_24px_60px_-24px_rgba(17,24,39,0.35)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-4 sm:px-6">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[12px] font-medium text-[#1E3A5F]">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 font-serif text-2xl leading-[1.05] tracking-[-0.02em] text-[#111827]"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#1E3A5F] hover:text-[#111827] sm:inline-flex"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  )}

                  <a
                    href={encodedSelectedPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1E3A5F]"
                  >
                    <span>Open Full</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>

                  <a
                    href={encodedSelectedPath}
                    download
                    aria-label={`Download ${selectedCert.title}`}
                    title="Download"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1E3A5F]/50 hover:text-[#111827]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1E3A5F]/50 hover:text-[#111827]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6">
                {selectedCert.fileType === "image" ? (
                  <div className="flex items-center justify-center">
                    <Image
                      src={encodedSelectedPath}
                      alt={selectedCert.title}
                      width={1200}
                      height={850}
                      className="max-h-[72vh] w-auto rounded-xl border border-[#E5E7EB] bg-white object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <iframe
                      src={`${encodedSelectedPath}#view=FitH`}
                      title={selectedCert.title}
                      className="h-[68vh] w-full rounded-xl border border-[#E5E7EB] bg-white"
                    />
                    <p className="text-center text-xs text-[#6B7280]">
                      Having trouble viewing inline?{" "}
                      <a
                        href={encodedSelectedPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1E3A5F] underline underline-offset-2 hover:text-[#111827]"
                      >
                        Open full PDF in a new tab
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
