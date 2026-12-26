
import React from 'react';
import { Github, ArrowUpRight, Code2 } from 'lucide-react';
import { projectsData, profileData } from '../data/portfolioData';

const Projects = () => {
  // Keep these two projects first; any future projects follow automatically.
  const preferredOrder = ['college-connect', 'campus-placement-portal'];

  const orderedProjects = [...projectsData].sort((a, b) => {
    const indexA = preferredOrder.indexOf(a.id);
    const indexB = preferredOrder.indexOf(b.id);

    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-24 md:py-32"
    >
      {/* Subtle monochrome lighting */}
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-white/[0.025] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-orange-500" />
              <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-orange-500">
                Selected Work / Projects
              </p>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight text-[#F1F1F1] sm:text-6xl">
              Things I’ve
              <span className="text-[#777777]"> Built.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#999999] sm:text-base">
              Practical applications built while learning software engineering,
              backend development, and database design.
            </p>
          </div>

          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 border-b border-white/20 pb-2 text-sm font-medium text-[#E5E5E5] transition hover:border-orange-500 hover:text-orange-400"
          >
            <Github className="h-4 w-4" />
            Explore GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Project cards: add new entries in portfolioData.js */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {orderedProjects.map((project, index) => (
            <article
              key={project.id}
              className="group overflow-hidden border border-white/10 bg-[#080808] transition-colors duration-300 hover:border-orange-500/40"
            >
              {/* Project cover */}
              <div className="relative h-56 overflow-hidden border-b border-white/10 bg-[#101010] sm:h-64">
                <img
                  src={project.coverImage}
                  alt={`${project.title} project cover`}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/10 to-black/10" />

                <span className="absolute left-5 top-5 border border-white/15 bg-black/70 px-3 py-1.5 font-mono-code text-[10px] uppercase tracking-wider text-[#E5E5E5] backdrop-blur-sm">
                  Project 0{index + 1}
                </span>

                {/* <span className="absolute right-5 top-5 border border-white/15 bg-black/70 px-3 py-1.5 font-mono-code text-[10px] text-[#D4D4D4] backdrop-blur-sm">
                  {project.period}
                </span> */}

                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs text-white/80">
                  <Code2 className="h-4 w-4 text-orange-500" />
                  {project.category}
                </div>
              </div>

              {/* Project details */}
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F1F1F1] transition-colors group-hover:text-orange-400 sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-0 text-sm leading-7 text-[#999999] sm:min-h-[84px]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/10 bg-white/[0.025] px-3 py-1.5 font-mono-code text-[10px] text-[#BDBDBD] transition-colors hover:border-orange-500/30 hover:text-orange-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#666666]">
                    Source code
                  </span>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E5E5E5] transition hover:text-orange-400"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Future project hint */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-[#777777]">
            More projects will appear here as I build and ship them.
          </p>
          <span className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#666666]">
            Learn · Build · Improve
          </span>
        </div>
      </div>
    </section>
  );
};

export default Projects;
