
import React from 'react';

const firstRow = [
  'JAVA DEVELOPMENT',
  'SPRING BOOT',
  'REST API',
  'BACKEND ENGINEERING',
  'JAVA DEVELOPMENT',
  'SPRING BOOT',
];

const secondRow = [
  'SQL & DATABASES',
  'PROBLEM SOLVING',
  'FULL-STACK PROJECTS',
  'CLEAN CODE',
  'SQL & DATABASES',
  'PROBLEM SOLVING',
];

const SkillsStrip = () => {
  return (
    <section
      aria-label="Development skills"
      className="relative overflow-hidden bg-[#050505] py-12 sm:py-16"
    >
      <style>{`
        @keyframes strip-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes strip-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        .skills-strip-left {
          animation: strip-left 28s linear infinite;
        }

        .skills-strip-right {
          animation: strip-right 32s linear infinite;
        }

        .skills-strip:hover .skills-strip-left,
        .skills-strip:hover .skills-strip-right {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-strip-left,
          .skills-strip-right {
            animation: none;
          }
        }
      `}</style>

      <div className="skills-strip relative mx-auto flex min-h-[190px] w-full max-w-[1600px] items-center justify-center sm:min-h-[230px]">

        {/* Orange strap — tilted left */}
        <div className="absolute left-1/2 top-1/2 z-10 w-[115%] -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] overflow-hidden border-y border-[#F97316] bg-[#FA1F04] py-4 sm:py-5">
          <div className="skills-strip-left flex w-max">
            {[...firstRow, ...firstRow].map((item, index) => (
              <span
                key={`orange-${index}`}
                className="flex shrink-0 items-center gap-7 px-5 font-mono-code text-xs font-bold tracking-[0.16em] text-black sm:gap-10 sm:px-8 sm:text-sm"
              >
                {item}
                <span className="text-xl font-normal">✳</span>
              </span>
            ))}
          </div>
        </div>

        {/* Off-white strap — tilted right, overlapping at centre */}
        <div className="absolute left-1/2 top-1/2 z-20 w-[115%] -translate-x-1/2 -translate-y-1/2 rotate-[4deg] overflow-hidden border-y border-white/30 bg-[#E7E7E7] py-4 sm:py-5">
          <div className="skills-strip-right flex w-max">
            {[...secondRow, ...secondRow].map((item, index) => (
              <span
                key={`white-${index}`}
                className="flex shrink-0 items-center gap-7 px-5 font-mono-code text-xs font-bold tracking-[0.16em] text-[#030302] sm:gap-10 sm:px-8 sm:text-sm"
              >
                {item}
                <span className="text-xl font-normal text-[#FA1F04]">✳</span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillsStrip;
