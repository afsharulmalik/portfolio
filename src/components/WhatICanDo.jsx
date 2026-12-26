import React from 'react';
import { skillsData } from '../data/portfolioData';

const WhatICanDo = () => {
  return (
    <section id="skills" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#0EA5E9]">
              Capabilities &amp; Tech Stack
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-[#E7E7E7] sm:text-5xl">
              What Can I Do
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A9AAAB]">
            Hover over any card to explore the tools, technologies, and engineering
            practices I use to build software.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillsData.map((skill) => (
            <div
              key={skill.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#080B12] transition-all duration-300 hover:border-[#0EA5E9]/70 hover:shadow-[0_0_30px_rgba(14,165,233,0.12)]"
            >
              {/* Image Header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={skill.image}
                  alt={skill.title}
                  className="h-full w-full object-cover opacity-50 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/50 to-transparent" />
                <span className="font-mono-code absolute left-5 top-4 text-xs text-[#0EA5E9]">
                  {skill.id}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-[#E7E7E7]">
                  {skill.title}
                </h3>
                <p className="mt-2 text-sm text-[#A9AAAB]">{skill.description}</p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono-code mb-3 text-[11px] uppercase tracking-wider text-[#0EA5E9]">
                    Key Skills Included
                  </p>
                  <ul className="grid grid-cols-1 gap-2 text-sm text-[#E7E7E7]/90 sm:grid-cols-2">
                    {skill.points.map((point, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FA1F04]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo;