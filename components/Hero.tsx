"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { heroStats, siteProfile } from "@/data/portfolioData";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB]/80 bg-[#FAF9F6] py-20 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0B1120] lg:py-24">
      {/* Subtle tactile dot-grid background texture */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_45%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white/90 px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] text-[#4B5563] transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#111827]/90 dark:text-[#94A3B8]">
            <MapPin
              className="h-3.5 w-3.5 text-[#1E3A5F] dark:text-[#38BDF8]"
              strokeWidth={1.75}
            />
            <span>{siteProfile.location}</span>
            <span aria-hidden="true" className="text-[#D1D5DB] dark:text-[#334155]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#111827] dark:text-[#F8FAFC]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
              />
              <span>{siteProfile.availability}</span>
            </span>
          </div>

          <h1 className="font-serif text-5xl leading-[1.05] tracking-[-0.02em] text-[#111827] dark:text-[#F8FAFC] sm:text-6xl">
            {siteProfile.name}
          </h1>

          <p className="mt-4 font-sans text-base font-medium tracking-tight text-[#1E3A5F] dark:text-[#38BDF8] sm:text-lg">
            {siteProfile.roleLine}
          </p>

          <p className="mt-4 max-w-xl font-sans text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#94A3B8]">
            {siteProfile.shortBio}
          </p>

          {/* Compact 3-column stat row */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 transition-colors duration-300 hover:border-[#1E3A5F]/40 dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#38BDF8]/40"
              >
                <p className="font-mono text-[12px] font-semibold tracking-[0.02em] text-[#111827] dark:text-[#F8FAFC]">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[12px] text-[#6B7280] dark:text-[#94A3B8]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1E3A5F] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#7DD3FC]"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 hover:border-[#1E3A5F] hover:text-[#1E3A5F] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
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
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#1E3A5F] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>

            <a
              href={siteProfile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#1E3A5F] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${siteProfile.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#1E3A5F] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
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
          <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-[420px]">
            {/* Ultra-soft ambient radial glow behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#1E3A5F]/[0.05] blur-3xl dark:bg-[#38BDF8]/[0.08]"
            />
            {/* Portrait frame */}
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.22)] transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#111827] dark:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#F3F1EC] dark:bg-[#0F172A]">
                <Image
                  src={siteProfile.portraitSrc}
                  alt={siteProfile.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 420px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
