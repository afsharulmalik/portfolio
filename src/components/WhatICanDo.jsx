
import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const WhatICanDo = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section
      id="skills"
      className="border-b border-white/10 bg-[#050505] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-5 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono-code text-xs uppercase tracking-[0.25em] text-[#F97316]">
              Capabilities &amp; Expertise
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              How I Can Help<span className="text-[#F97316]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/50">
            Explore my capabilities and the tools I use to build practical,
            reliable software.
          </p>
        </div>

        <div className="border-t border-white/15">
          {skillsData.map((skill, index) => {
            const isActive = activeSkill === index;

            return (
              <article
                key={skill.id}
                onMouseEnter={() => setActiveSkill(index)}
                onMouseLeave={() => setActiveSkill(null)}
                className={`border-b border-white/15 transition-colors duration-300 ${
                  isActive ? 'bg-[#0A0A0A]' : 'bg-transparent'
                }`}
              >
                {/* Always-visible list row */}
                <button
                  type="button"
                  onFocus={() => setActiveSkill(index)}
                  onClick={() => setActiveSkill(index)}
                  aria-expanded={isActive}
                  className="flex w-full items-center gap-4 py-6 text-left sm:py-8 md:py-9"
                >
                  <span
                    className={`font-mono-code text-xs ${
                      isActive ? 'text-[#F97316]' : 'text-white/35'
                    }`}
                  >
                    {skill.id}
                  </span>

                  <span
                    className={`flex-1 text-xl font-medium tracking-tight transition-all duration-300 sm:text-2xl md:text-3xl ${
                      isActive
                        ? 'translate-x-1 text-white'
                        : 'text-white/50'
                    }`}
                  >
                    {skill.title}
                  </span>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-[#F97316] bg-[#F97316] text-black'
                        : 'border-white/15 text-white/50'
                    }`}
                  >
                    {isActive ? (
                      <ArrowDownRight size={20} />
                    ) : (
                      <ArrowUpRight size={20} />
                    )}
                  </span>
                </button>

                {/* Full-width expanding details */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isActive
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                  aria-hidden={!isActive}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid gap-8 pb-8 pl-0 sm:pb-10 md:grid-cols-[1fr_1fr] md:gap-16 md:pb-12 md:pl-10 ${
                        isActive
                          ? 'translate-y-0'
                          : '-translate-y-3'
                      } transition-transform duration-500`}
                    >
                      <div>
                        <p className="mb-4 font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#F97316]">
                          Expertise / {skill.id}
                        </p>

                        <h3 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                          {skill.title}
                          <span className="text-[#F97316]">.</span>
                        </h3>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                          {skill.description}
                        </p>
                      </div>

                      <div>
                        <p className="mb-4 font-mono-code text-[10px] uppercase tracking-[0.22em] text-white/35">
                          Tools &amp; Capabilities
                        </p>

                        <ul>
                          {skill.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 border-t border-white/10 py-3 text-sm leading-6 text-white/80"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo;
