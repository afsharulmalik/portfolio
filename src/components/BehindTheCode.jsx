import React, { useState } from 'react';
import { behindTheCodeData } from '../data/portfolioData';

const BehindTheCode = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="behind-the-code"
      className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#030302] via-[#050A14] to-[#030302] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#0EA5E9]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#0EA5E9]">
            BEHIND THE CODE / ENGINEERING NOTES
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-[#E7E7E7] sm:text-6xl">
            EVERY LINE HAS A REASON.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#A9AAAB] md:text-lg">
            “Great software isn&apos;t just about writing code. It&apos;s about
            understanding problems, making thoughtful decisions, and building
            solutions that work.”
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {behindTheCodeData.map((block, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={block.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => e.key === 'Enter' && setActiveIndex(index)}
                className={`group relative cursor-pointer rounded-2xl border p-8 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] ${
                  isActive
                    ? 'border-[#0EA5E9]/80 bg-[#081224]/80 shadow-[0_0_35px_rgba(14,165,233,0.12)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-[#0EA5E9]/50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-6xl font-bold text-white/15 transition group-hover:text-[#0EA5E9]/60">
                    {block.number}
                  </span>
                  <span className="font-mono-code text-[11px] text-[#0EA5E9]">
                    {block.codeTag}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold text-[#E7E7E7]">
                  {block.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#A9AAAB]">
                  {block.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {block.highlights.map((item, idx) => (
                    <span
                      key={idx}
                      className="font-mono-code rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-[#E7E7E7]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BehindTheCode;