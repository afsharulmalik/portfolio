import React from 'react';
import { Mail, Github, Code2, Twitter, ArrowDownRight } from 'lucide-react';
import { profileData, tapeItems } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10 pt-14 md:pt-20">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#00314F]/40 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <p className="font-mono-code mb-4 text-xs uppercase tracking-[0.25em] text-[#0EA5E9]">
            {profileData.role} · {profileData.location}
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#E7E7E7] sm:text-6xl md:text-7xl">
            {profileData.name}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A9AAAB] md:text-lg">
            {profileData.summary}
          </p>

          {/* Let's Contact + Email */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#38BDF8]"
            >
              <Mail className="h-4 w-4" />
              Let&apos;s Contact: {profileData.email}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-[#E7E7E7] transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              View Projects <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          {/* Social Links: LeetCode, Twitter, GitHub */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profileData.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[#E7E7E7] transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              <Code2 className="h-3.5 w-3.5" /> LeetCode
            </a>
            <a
              href={profileData.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[#E7E7E7] transition hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
            >
              <Twitter className="h-3.5 w-3.5" /> Twitter / X
            </a>
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[#E7E7E7] transition hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>
        </div>

        {/* Right Portrait Frame with "AFSHARUL" Overlay */}
        <div className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#080B12] p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <img
                src={profileData.heroPhoto}
                alt="Afsharul Malik"
                className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030302] via-[#030302]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[#0EA5E9]">
                  Software Developer
                </p>
                <p className="font-display text-4xl font-bold tracking-wider text-[#E7E7E7] sm:text-5xl">
                  {profileData.shortBrand}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Skills Marquee Tape */}
      <div className="border-t border-white/10 bg-[#00314F]/20 py-4">
        <div className="animate-marquee-fast flex items-center gap-8">
          {[...tapeItems, ...tapeItems].map((item, idx) => (
            <span
              key={idx}
              className="font-display flex items-center gap-8 whitespace-nowrap text-sm font-semibold tracking-widest text-[#E7E7E7]"
            >
              <span>{item}</span>
              <span className="text-[#FA1F04]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;