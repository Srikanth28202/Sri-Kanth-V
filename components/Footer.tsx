"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteProfile } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-10 border-b border-[#E5E7EB] pb-14 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                Contact
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-5xl">
                Let&apos;s connect.
              </h2>
              <p className="mt-3 max-w-md font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                Open to conversations around AI/ML engineering, data analytics, and thoughtful software development.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4B5563]">
              <a
                href={`mailto:${siteProfile.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111827]"
              >
                <Mail className="h-4 w-4 text-[#1E3A5F]" strokeWidth={1.75} />
                <span>{siteProfile.email}</span>
              </a>

              <a
                href={`tel:${siteProfile.phone}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111827]"
              >
                <Phone className="h-4 w-4 text-[#1E3A5F]" strokeWidth={1.75} />
                <span>{siteProfile.phone}</span>
              </a>

              <a
                href={siteProfile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111827]"
              >
                <Linkedin className="h-4 w-4 text-[#1E3A5F]" strokeWidth={1.75} />
                <span>LinkedIn</span>
              </a>

              <a
                href={siteProfile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111827]"
              >
                <Github className="h-4 w-4 text-[#1E3A5F]" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 font-mono text-[12px] text-[#6B7280] sm:flex-row sm:items-center">
            <p>© 2026 {siteProfile.name}</p>
            <p>{siteProfile.location}</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
