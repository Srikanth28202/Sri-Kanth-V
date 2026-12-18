"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, Menu, X } from "lucide-react";
import { navLinks, siteProfile } from "@/data/portfolioData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5E7EB]/90 bg-[#FAF9F6]/85 backdrop-blur-md"
          : "border-b border-transparent bg-[#FAF9F6]/70"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 font-serif text-xl leading-[1.05] tracking-[-0.02em] text-[#111827] transition-colors hover:text-[#1E3A5F]"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F3F1EC]">
            <Image
              src={siteProfile.portraitSrc}
              alt=""
              fill
              sizes="32px"
              className="object-cover object-top"
            />
          </span>
          <span>{siteProfile.name}</span>
        </a>

        <nav className="hidden items-center gap-7 font-sans md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#111827]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteProfile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] text-[#111827] transition-colors duration-200 hover:border-[#1E3A5F] hover:text-[#1E3A5F] md:inline-flex"
          >
            <span>Resume</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#1E3A5F]" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#1E3A5F]/50 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5E7EB] bg-[#FAF9F6]/95 px-6 py-4 backdrop-blur-md sm:px-10 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteProfile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.03em] text-[#111827] transition-colors hover:border-[#1E3A5F] hover:text-[#1E3A5F]"
            >
              <span>Resume</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#1E3A5F]" strokeWidth={1.75} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
