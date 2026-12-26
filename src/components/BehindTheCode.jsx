
import React, { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { behindTheCodeData } from '../data/portfolioData';

const BehindTheCode = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="behind-the-code"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-24 md:py-32"
    >
      {/* Subtle monochrome lighting */}
      <div className="pointer-events-none absolute -top-40 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-white/[0.025] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-orange-500" />
              <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-orange-500">
                Behind the Code / Engineering Notes
              </p>
            </div>

            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F1F1F1] sm:text-6xl lg:text-7xl">
              EVERY LINE
              <span className="block text-[#777777]">
                HAS A REASON.
              </span>
            </h2>
          </div>

          <div className="md:col-span-4 md:pb-2">
            <p className="max-w-md text-base leading-7 text-[#999999] md:text-lg">
              Great software is not just about writing code. It is about
              understanding problems, making thoughtful decisions, and
              building solutions that work.
            </p>
          </div>
        </div>

        {/* Small section divider */}
        <div className="mt-12 flex items-center justify-between border-y border-white/10 py-4">
          <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#777777] sm:text-xs">
            How I approach engineering
          </span>

          <span className="flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-widest text-[#777777] sm:text-xs">
            <Code2 className="h-4 w-4 text-orange-500" />
            Principles / 0{behindTheCodeData.length}
          </span>
        </div>

        {/* Engineering principle cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {behindTheCodeData.map((block, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={block.number}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`group relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-xl border p-6 text-left transition-all duration-300 sm:p-8 ${
                  isActive
                    ? 'border-orange-500/50 bg-white/[0.045]'
                    : 'border-white/10 bg-white/[0.015] hover:border-white/25 hover:bg-white/[0.03]'
                }`}
              >
                {/* Active indicator */}
                <div
                  className={`absolute left-0 top-0 h-px transition-all duration-500 ${
                    isActive ? 'w-full bg-orange-500' : 'w-0 bg-white/30'
                  }`}
                />

                <div className="flex items-start justify-between">
                  <span
                    className={`font-display text-6xl font-bold leading-none tracking-tight transition-colors duration-300 ${
                      isActive ? 'text-orange-500' : 'text-white/15'
                    }`}
                  >
                    {block.number}
                  </span>

                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#777777]">
                    {block.codeTag}
                  </span>
                </div>

                <div className="mt-8 flex-1">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F1F1F1]">
                    {block.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#999999]">
                    {block.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {block.highlights.map((item, idx) => (
                    <span
                      key={`${block.number}-${idx}`}
                      className={`rounded-sm border px-2.5 py-1.5 font-mono-code text-[10px] transition-colors duration-300 ${
                        isActive
                          ? 'border-orange-500/20 bg-orange-500/[0.06] text-[#D4D4D4]'
                          : 'border-white/10 bg-black/30 text-[#888888]'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#777777]">
                    Engineering principle
                  </span>

                  <ArrowUpRight
                    className={`h-4 w-4 transition-all duration-300 ${
                      isActive
                        ? 'translate-x-0.5 -translate-y-0.5 text-orange-500'
                        : 'text-[#777777]'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-[#888888]">
            Write with intent. Design with clarity. Build for the real world.
          </p>

          <a
            href="#projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#E5E5E5] transition-colors hover:text-orange-400"
          >
            See what I build
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BehindTheCode;
