
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050505]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">

        {/* Brand — Left */}
        <a
          href="#top"
          className="shrink-0 font-display text-xl font-bold tracking-wider text-[#F5F5F5] transition-colors hover:text-white"
        >
          {profileData.shortBrand}
          <span className="text-[#F97316]">.</span>
        </a>

        {/* Navigation + CTA — Right */}
        <div className="flex items-center gap-5 lg:gap-8">

          <nav className="hidden items-center gap-5 text-sm text-white/55 lg:flex xl:gap-7">
            <a
              href="#journey"
              className="whitespace-nowrap transition-colors duration-200 hover:text-[#F97316]"
            >
              Journey
            </a>

            <a
              href="#skills"
              className="whitespace-nowrap transition-colors duration-200 hover:text-[#F97316]"
            >
              What I Can Do
            </a>

            <a
              href="#projects"
              className="whitespace-nowrap transition-colors duration-200 hover:text-[#F97316]"
            >
              Projects
            </a>

            <a
              href="#behind-the-code"
              className="whitespace-nowrap transition-colors duration-200 hover:text-[#F97316]"
            >
              Behind the Code
            </a>
          </nav>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F97316]/50 px-4 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-black"
          >
            Let's Talk
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
