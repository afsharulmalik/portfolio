import React from 'react';
import { ArrowUpRight, Github, Linkedin, Code2 } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const Footer = () => {
  const marqueeText = Array(6).fill('LET’S BUILD SOMETHING MEANINGFUL');

  return (
    <footer className="overflow-hidden bg-[#030302] text-[#E7E7E7]">
      {/* Marquee Band */}
      {/* Nexora-inspired Moving CTA Band */}
      <div className="footer-marquee-stage">
        <div className="footer-marquee-band">
          <div className="footer-marquee-track">
            {[...Array(4), ...Array(4)].map((_, idx) => (
              <span key={idx} className="footer-marquee-item">
                Let&apos;s build something together
                <span className="footer-marquee-star">✳</span>
              </span>
            ))}
          </div>
        </div>
      </div>


      {/* Multi-Column Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="font-display text-2xl font-bold">Md Afsharul Malik</h3>
          <p className="mt-1 text-sm text-[#0EA5E9]">
            Aspiring Software Engineer
          </p>
          <p className="mt-4 max-w-sm text-sm text-[#A9AAAB]">
            Have an idea or opportunity? Let&apos;s connect.
          </p>
          <a
            href={`mailto:${profileData.email}`}
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#38BDF8]"
          >
            Get in Touch <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono-code mb-4 text-xs uppercase tracking-widest text-[#A9AAAB]">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#top" className="transition hover:text-[#FA1F04]">
                About
              </a>
            </li>
            <li>
              <a href="#journey" className="transition hover:text-[#FA1F04]">
                Journey
              </a>
            </li>
            <li>
              <a href="#skills" className="transition hover:text-[#FA1F04]">
                Tech Stack
              </a>
            </li>
            <li>
              <a href="#projects" className="transition hover:text-[#FA1F04]">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-[#FA1F04]">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="font-mono-code mb-4 text-xs uppercase tracking-widest text-[#A9AAAB]">
            Connect
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profileData.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              <Code2 className="h-4 w-4" /> LeetCode
            </a>
            <a
              href={profileData.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs transition hover:border-[#FA1F04] hover:text-[#FA1F04]"
            >
              <Code2  className="h-4 w-4" /> Twitter
              </a>  
          </div>
          {/* <p className="mt-6 text-sm text-[#A9AAAB]">{profileData.email}</p> */}
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-[#A9AAAB]">
        © 2026 Afsharul Malik. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;