import React from 'react';
import { profileData } from '../data/portfolioData';

const Journey = () => {
  return (
    <section id="journey" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080B12]">
            <img
              src={profileData.journeyPhoto}
              alt="Coding journey workspace"
              className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#0EA5E9]">
            About My Journey
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#E7E7E7] sm:text-5xl">
            From Learning Fundamentals to Building Real Systems.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#A9AAAB]">
            I am pursuing my BTech in Computer Science and Engineering at{' '}
            <span className="text-[#E7E7E7]">
              GOEL Institute of Technology and Management
            </span>{' '}
            (graduating in 2027, 7.5 CGPA). Over time, I moved from writing simple
            Java programs to developing full-stack applications with Spring Boot,
            React, and MySQL.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#A9AAAB]">
            During my time as a Java Developer (learner) at{' '}
            <span className="text-[#E7E7E7]">Global Horizon Infotech</span> (July
            2026 – September 2026), I strengthened my Core and Advanced Java skills.
            Alongside academics, I actively solve DSA and SQL problems on LeetCode
            (220+ solved, SQL 50 badge) to build a strong foundation for Software
            Engineer roles.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="font-mono-code text-xs text-[#0EA5E9]">JULY – SEPT 2026</p>
              <p className="mt-1 font-medium text-[#E7E7E7]">
                Java Developer (Learner)
              </p>
              <p className="text-sm text-[#A9AAAB]">Global Horizon Infotech</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="font-mono-code text-xs text-[#0EA5E9]">2023 – 2027</p>
              <p className="mt-1 font-medium text-[#E7E7E7]">
                BTech in Computer Science
              </p>
              <p className="text-sm text-[#A9AAAB]">GOEL ITM · 7.5 CGPA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;