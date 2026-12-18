"use client";

import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteProfile } from "@/data/portfolioData";

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${siteProfile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-24"
    >
      {/* Subtle tactile dot-grid background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000_55%,transparent_100%)]"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 border-b border-[#E5E7EB] pb-16 lg:grid-cols-12">
            {/* Left Column: Connect Copy & Direct Links */}
            <div className="lg:col-span-6">
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-normal tracking-[-0.02em] text-[#1E3A5F]/25 select-none sm:text-3xl"
                >
                  05
                </span>
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                  Contact
                </p>
              </div>
              <h2 className="mt-2 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-[#111827] sm:text-5xl">
                Let&apos;s connect.
              </h2>
              <p className="mt-4 max-w-md font-sans text-[16px] leading-[1.6] text-[#4B5563]">
                Open to conversations around AI/ML engineering, data analytics, and thoughtful full-stack software development.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-3 text-sm text-[#111827] transition-all duration-200 hover:border-[#1E3A5F]/50 hover:bg-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#1E3A5F]" strokeWidth={1.75} />
                  <span className="truncate">{siteProfile.email}</span>
                </a>

                <a
                  href={`tel:${siteProfile.phone}`}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-3 text-sm text-[#111827] transition-all duration-200 hover:border-[#1E3A5F]/50 hover:bg-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#1E3A5F]" strokeWidth={1.75} />
                  <span>{siteProfile.phone}</span>
                </a>

                <a
                  href={siteProfile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-3 text-sm text-[#111827] transition-all duration-200 hover:border-[#1E3A5F]/50 hover:bg-white"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#1E3A5F]" strokeWidth={1.75} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={siteProfile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-3 text-sm text-[#111827] transition-all duration-200 hover:border-[#1E3A5F]/50 hover:bg-white"
                >
                  <Github className="h-4 w-4 shrink-0 text-[#1E3A5F]" strokeWidth={1.75} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right Column: Quick Send a Message Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6 sm:p-7">
                <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#1E3A5F] uppercase">
                  Send a Message
                </p>
                <p className="mt-1.5 font-sans text-sm text-[#4B5563]">
                  Have a role, project, or collaboration in mind? Drop a note directly.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[#6B7280] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (sent) setSent(false);
                        }}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E3A5F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[#6B7280] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (sent) setSent(false);
                        }}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E3A5F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[#6B7280] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (sent) setSent(false);
                      }}
                      placeholder="Write a brief message..."
                      className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E3A5F] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1E3A5F]"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Send Message</span>
                    </button>

                    {sent && (
                      <p className="font-mono text-[12px] text-[#1E3A5F]">
                        Opening your mail client...
                      </p>
                    )}
                  </div>
                </form>
              </div>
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
