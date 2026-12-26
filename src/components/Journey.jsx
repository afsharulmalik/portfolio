
import React from 'react';
import { profileData } from '../data/portfolioData';

const Journey = () => {
  return (
    <section
      id="journey"
      className="border-b border-white/10 bg-[#030302] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.3em] text-[#A9AAAB]">
              01 / The Journey
            </p>

            <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-[#E7E7E7] sm:text-5xl lg:text-6xl">
              Built through curiosity.
              <span className="block text-[#777777]">
                Driven by code.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-6 text-[#A9AAAB] md:text-right">
            My path from learning programming fundamentals to building
            practical software projects.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Original journey photo */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden border border-white/10 bg-[#080808]">
              <img
                src="/journey.webp"
                alt="My coding journey"
                className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-[0.25em] text-white/60">
                    Currently
                  </p>
                  <p className="mt-2 text-lg font-medium text-white">
                    Learning. Building. Improving.
                  </p>
                </div>
                <span className="mb-1 h-2 w-2 rounded-full bg-[#A9AAAB]" />
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[#A9AAAB]">
                A little about me
              </p>

              <h3 className="mt-5 max-w-2xl text-2xl font-medium leading-snug tracking-tight text-[#E7E7E7] sm:text-3xl">
                Turning concepts into applications that solve real problems.
              </h3>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#A9AAAB] sm:text-base">
                I am pursuing my B.Tech in Computer Science and Engineering
                at{' '}
                <span className="text-[#E7E7E7]">
                  Dr. A. P. J. Abdul Kalam Technical University, Lucknow
                </span>
                , graduating in 2027. My journey began with programming
                fundamentals and Java, and continues through backend
                development, databases, problem-solving and building
                practical projects.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A9AAAB] sm:text-base">
                I work with Java, SQL and backend technologies, while
                strengthening my understanding through DSA practice and
                projects such as CollegeConnect, CampusPlacementPortal and GoRide. My goal is to
                become a Software Engineer who can build reliable,
                maintainable applications.
              </p>
            </div>

            {/* Timeline cards */}
            <div className="mt-10 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              <div className="bg-[#030302] p-5 sm:p-6">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#A9AAAB]">
                  Graduation [2023 — 2027]
                </p>
                <p className="mt-4 text-base font-medium text-[#E7E7E7]">
                  Computer Science and Engineering
                </p>
                <p className="mt-2 text-sm leading-6 text-[#A9AAAB]">
                  Dr. A. P. J. Abdul Kalam Technical University
                </p>
                <p className="mt-4 text-xs text-[#E7E7E7]">
                  B.Tech · CSE
                </p>
              </div>

              <div className="bg-[#030302] p-5 sm:p-6">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#A9AAAB]">
                  JUL — SEP 2026
                </p>
                <p className="mt-4 text-base font-medium text-[#E7E7E7]">
                  Java Development
                </p>
                <p className="mt-2 text-sm leading-6 text-[#A9AAAB]">
                  Global Horizon Infotech
                </p>
                <p className="mt-4 text-xs text-[#E7E7E7]">
                  Core Java · Advanced Java
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
