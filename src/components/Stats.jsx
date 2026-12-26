import React from 'react';
import { statsData } from '../data/portfolioData';

const Stats = () => {
  return (
    <section className="border-b border-white/10 bg-[#05080F] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#0EA5E9]">
            Milestones
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#E7E7E7] sm:text-5xl">
            Built by Code. Driven by Curiosity.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-[#030302] p-6 text-center transition hover:border-[#0EA5E9]/60"
            >
              <p className="font-display text-5xl font-bold text-[#E7E7E7]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0EA5E9]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#A9AAAB]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;