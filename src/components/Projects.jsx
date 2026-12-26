import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { projectsData, profileData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="border-b border-white/10 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-[#0EA5E9]">
              Selected Work
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-[#E7E7E7] sm:text-5xl">
              Latest Projects
            </h2>
          </div>

          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#E7E7E7] transition hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
          >
            View All Work on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Projects Grid — Add new items inside src/data/portfolioData.js */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080B12] transition hover:border-[#0EA5E9]/60"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-transparent" />
                <span className="font-mono-code absolute right-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] text-[#E7E7E7] backdrop-blur-sm">
                  {project.period}
                </span>
              </div>

              <div className="p-6">
                <p className="font-mono-code text-xs text-[#0EA5E9]">
                  {project.category}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#E7E7E7]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A9AAAB]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-[#00314F] bg-[#00314F]/30 px-3 py-1 text-xs text-[#E7E7E7]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E7E7E7] transition hover:text-[#0EA5E9]"
                  >
                    <Github className="h-4 w-4" /> View Source Code
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;