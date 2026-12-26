
import React from 'react';
import {
  Mail,
  Github,
  Code2,
  ArrowDownRight,
  ArrowUpRight,
  Terminal,
  Linkedin,
  Twitter,
} from 'lucide-react';
import { profileData, tapeItems } from '../data/portfolioData';

const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] pt-16 md:pt-24"
    >
      {/* Subtle monochrome lighting */}
      <div className="pointer-events-none absolute -top-32 left-1/3 h-[28rem] w-[28rem] rounded-full bg-white/[0.035] blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-white/[0.025] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 lg:grid-cols-12 lg:gap-10">
        {/* Story and introduction */}
        <div className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
            <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-slate-300 sm:text-xs">
              {profileData.location} 
            </span>
          </div>

          <p className="mb-4 font-mono-code text-xs uppercase tracking-[0.3em] text-orange-500">
            {profileData.role}
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-[#F1F1F1] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
            I don’t just write code.
            <span className="mt-2 block text-[#A3A3A3]">
              I build what’s next.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            I’m {profileData.name}, a software developer focused on Java,
            backend engineering, and building practical solutions.
            Every project is another step from learning the fundamentals
            to engineering something real.
          </p>

          {/* Primary actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-black transition duration-300 hover:bg-orange-400"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-slate-200 transition hover:border-orange-500/60 hover:text-orange-400"
            >
              <Mail className="h-4 w-4" />
              Let’s Build Together
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-400"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <span className="text-white/15">/</span>

            <a
              href={profileData.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-400"
            >
              <Code2 className="h-4 w-4" />
              LeetCode
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <span className="text-white/15">/</span>

            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-400"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <span className="text-white/15">/</span>

            <a
              href={profileData.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-400"
            >
              <Twitter className="h-4 w-4" />
              X / Twitter
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <span className="text-white/15">/</span>

            <a
              href="#journey"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-orange-400"
            >
              My Journey
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Engineering focus */}
          <div className="mt-12 border-t border-white/10 pt-6">
            <p className="mb-4 font-mono-code text-[10px] uppercase tracking-[0.25em] text-slate-500">
              Currently building my foundation in
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                'Java',
                'Spring Boot',
                'PostgreSQL',
                'REST APIs',
                'DSA',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 font-mono-code text-xs text-slate-300 transition hover:border-orange-500/50 hover:text-orange-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Portrait and developer identity */}
        <div className="lg:col-span-5">
          <div className="group relative mx-auto max-w-md">
            <div className="absolute -inset-3 rounded-3xl bg-white/[0.04] opacity-70 blur-2xl transition duration-500 group-hover:opacity-100" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#080808] p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <img
                  src="/afsharul.webp"
                  alt="Afsharul Malik — software developer"
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/15 to-transparent" />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2 backdrop-blur-md">
                  <Terminal className="h-3.5 w-3.5 text-orange-500" />
                  <span className="font-mono-code text-[10px] text-slate-200">
                    BUILDING · LEARNING · REPEATING
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-orange-500">
                    The developer behind the code
                  </p>

                  <p className="mt-2 font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">
                    Md Afsharul Malik
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-xs text-slate-300">
                      From fundamentals to real-world projects
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-orange-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating focus label */}
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-white/10 bg-[#101010] px-4 py-3 shadow-2xl sm:-left-7">
              <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-500">
                Primary focus
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-100">
                Java · Backend
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology marquee */}
      {/* <div className="relative overflow-hidden border-t border-white/10 bg-white/[0.015] py-4">
        <div className="animate-marquee-fast flex w-max items-center gap-8">
          {[...tapeItems, ...tapeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono-code text-xs uppercase tracking-[0.2em] text-slate-400"
            >
              {item}
              <span className="text-orange-500">✳</span>
            </span>
          ))}
        </div>
      </div> */}
    </section>
  );
};

export default Hero;
