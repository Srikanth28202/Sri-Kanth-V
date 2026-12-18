"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { heroStats, siteProfile } from "@/data/portfolioData";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] py-16 sm:py-24">
      {/* Subtle graph-paper background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_45%,#000_55%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#4B5563]">
            <MapPin className="h-3.5 w-3.5 text-[#3B5B6B]" strokeWidth={1.75} />
            <span>
              {siteProfile.location} · {siteProfile.availability}
            </span>
          </div>

          <h1 className="font-serif text-5xl leading-[1.06] tracking-tight text-[#111827] sm:text-6xl">
            {siteProfile.name}
          </h1>

          <p className="mt-4 text-base font-medium tracking-tight text-[#3B5B6B] sm:text-lg">
            {siteProfile.roleLine}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-[17px]">
            {siteProfile.shortBio}
          </p>

          {/* Compact 3-column stat row */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 transition-colors duration-200 hover:border-[#3B5B6B]/40"
              >
                <p className="text-sm font-semibold tracking-tight text-[#111827]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1F2937]"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 hover:border-[#3B5B6B] hover:text-[#3B5B6B]"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 pt-1">
            <a
              href={siteProfile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#3B5B6B]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>

            <a
              href={siteProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#3B5B6B]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${siteProfile.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#3B5B6B]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-[360px] lg:px-4 lg:py-4">
            {/* Faint technical crosshair & node SVG accents behind top-left & right edges */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -top-3 -left-3 hidden h-28 w-28 text-[#CBD5E1] lg:block"
              fill="none"
            >
              <path
                d="M16 56 H88 M52 20 V92"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle cx="52" cy="56" r="3" fill="#FAF9F6" stroke="#3B5B6B" strokeWidth="1.2" />
              <circle cx="88" cy="56" r="2" fill="currentColor" />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute top-16 -right-4 hidden h-24 w-24 text-[#CBD5E1] lg:block"
              fill="none"
            >
              <path
                d="M20 20 L80 20 L80 80"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle cx="80" cy="20" r="2.5" fill="#FAF9F6" stroke="#3B5B6B" strokeWidth="1.2" />
              <circle cx="80" cy="80" r="2" fill="currentColor" />
            </svg>

            {/* Portrait frame */}
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.22)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#F3F1EC]">
                <Image
                  src={siteProfile.portraitSrc}
                  alt={siteProfile.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 360px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Floating Card 1: Top-Right (Model Performance) */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="absolute -top-2 -right-6 hidden w-48 rounded-xl border border-gray-200/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm lg:block"
            >
              <p className="text-[10px] font-semibold tracking-[0.06em] text-[#3B5B6B] uppercase">
                Model Performance
              </p>
              <svg
                viewBox="0 0 140 34"
                className="mt-1.5 h-8 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6 C26 7, 36 14, 58 18 C80 22, 102 27, 136 29"
                  stroke="#52796F"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="136" cy="29" r="2.5" fill="#52796F" />
              </svg>
              <div className="mt-1 flex items-center justify-between text-[10px] text-[#6B7280]">
                <span>Training Loss</span>
                <span className="font-semibold text-[#111827]">Acc: 94.2%</span>
              </div>
            </motion.div>

            {/* Floating Card 2: Bottom-Left (Code Snippet) */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className="absolute bottom-14 -left-10 hidden w-56 rounded-xl border border-gray-200/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm lg:block"
            >
              <pre className="font-mono text-[10.5px] leading-snug text-[#111827]">
                <code>
                  <span className="text-[#3B5B6B]">import</span> torch;{"\n"}
                  model = AI_Class()
                </code>
              </pre>
              <div className="mt-2 flex items-center gap-1.5 border-t border-gray-200/70 pt-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="font-mono text-[9.5px] text-[#4B5563]">
                  Status: Active // Data pipeline online
                </span>
              </div>
            </motion.div>

            {/* Floating Card 3: Bottom-Right (BharatAgri 360) */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="absolute -right-5 -bottom-2 hidden w-44 rounded-xl border border-gray-200/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm lg:block"
            >
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#FAF9F6] text-[#3B5B6B] ring-1 ring-gray-200/80">
                  <BarChart3 className="h-3 w-3" strokeWidth={1.75} />
                </span>
                <span className="text-[11px] font-semibold text-[#111827]">
                  BharatAgri 360
                </span>
              </div>
              <svg
                viewBox="0 0 130 28"
                className="mt-2 h-6 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 24 C28 22, 42 15, 64 16 C86 17, 102 8, 126 4"
                  stroke="#3B5B6B"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="126" cy="4" r="2.5" fill="#3B5B6B" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
