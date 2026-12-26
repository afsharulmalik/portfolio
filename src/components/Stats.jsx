
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { statsData } from '../data/portfolioData';

const Stats = () => {
  return (
    <section
      id="stats"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-24 md:py-32"
    >
      {/* Subtle lighting */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.025] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-14 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-orange-500" />
              <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-orange-500">
                Milestones / Progress
              </p>
            </div>

            <h2 className="font-display max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl">
              Built by Code.
              <span className="block text-[#777777]">
                Driven by Curiosity.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#999999] md:pb-1">
            Every milestone represents another step in my journey toward
            becoming a better software engineer.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="group relative min-h-[210px] bg-[#080808] p-7 transition-colors duration-300 hover:bg-[#101010] sm:p-8"
            >
              {/* Top accent */}
              <div className="absolute left-0 top-0 h-px w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />

              <div className="flex items-start justify-between">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  0{idx + 1} / Milestone
                </span>

                <ArrowUpRight className="h-4 w-4 text-[#555555] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500" />
              </div>

              <p className="mt-9 font-display text-4xl font-bold tracking-tight text-[#F1F1F1] transition-colors duration-300 group-hover:text-orange-400 sm:text-5xl">
                {stat.value}
              </p>

              <p className="mt-3 text-sm font-semibold text-[#E5E5E5]">
                {stat.label}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#888888]">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Footer line */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#666666]">
            Continuous learning. Consistent progress.
          </p>

          <span className="h-px w-16 bg-white/15 sm:w-28" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
