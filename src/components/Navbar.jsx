import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030302]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-wider text-[#E7E7E7]"
        >
          {profileData.shortBrand}
          <span className="text-[#0EA5E9]">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-[#A9AAAB] md:flex">
          <a href="#journey" className="transition hover:text-[#E7E7E7]">
            Journey
          </a>
          <a href="#skills" className="transition hover:text-[#E7E7E7]">
            Tech Stack
          </a>
          <a href="#projects" className="transition hover:text-[#E7E7E7]">
            Projects
          </a>
          <a href="#behind-the-code" className="transition hover:text-[#E7E7E7]">
            Behind the Code
          </a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 px-4 py-2 text-xs font-medium text-[#E7E7E7] transition hover:border-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-black"
        >
          Let&apos;s Contact <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
};

export default Navbar;