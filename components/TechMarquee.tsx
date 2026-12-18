import { marqueeStack } from "@/data/portfolioData";

function MarqueeItems() {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {marqueeStack.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-6 font-mono text-[12px] font-medium tracking-[0.14em] text-[#4B5563] uppercase dark:text-[#94A3B8]"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-[#1E3A5F]/40 dark:bg-[#38BDF8]/50"
          />
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <div
      aria-label="Core technology stack"
      className="marquee-wrapper overflow-hidden border-b border-[#E5E7EB]/80 bg-white py-3.5 transition-colors duration-300 dark:border-[#1E293B] dark:bg-[#0F172A]"
    >
      <div className="animate-tech-marquee">
        <MarqueeItems />
        <div aria-hidden="true" className="flex shrink-0">
          <MarqueeItems />
        </div>
      </div>
    </div>
  );
}
