"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { siteProfile } from "@/data/portfolioData";

export function Hero() {
  return (
    <section className="border-b border-[#E5E7EB] py-16 sm:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#4B5563] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#3B5B6B]" strokeWidth={1.75} />
            <span>{siteProfile.location}</span>
          </div>

          <h1 className="font-serif text-5xl leading-[1.06] tracking-tight text-[#111827] sm:text-6xl">
            {siteProfile.name}
          </h1>

          <p className="mt-4 text-base font-medium tracking-tight text-[#3B5B6B] sm:text-lg">
            {siteProfile.roleLine}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-[17px]">
            {siteProfile.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1F2937]"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 hover:border-[#3B5B6B] hover:text-[#3B5B6B]"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 pt-1">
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

            <a
              href={siteProfile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume PDF"
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5563] transition-colors hover:text-[#3B5B6B]"
            >
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-sm lg:ml-auto lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.22)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#F3F1EC]">
                <Image
                  src={siteProfile.portraitSrc}
                  alt={siteProfile.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 400px"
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
