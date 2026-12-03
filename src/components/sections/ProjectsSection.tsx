import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { soundEngine } from '@/utils/sound';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeResumeId, setActiveResumeId] = useState<string>(
    PORTFOLIO_DATA.resumeProjects[0].id
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray<HTMLElement>('.project-reveal-frame');
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-[#f2efe9]/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-4 border-b border-[#f2efe9]/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#e8e0c8] uppercase">
              03 / SELECTED PROJECTS
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-[#f2efe9] uppercase">
              Full-Stack &amp; Web Builds
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#a19e98]">
            Scalable MERN applications, role-based portals, real estate platforms, and animation-driven corporate websites.
          </p>
        </div>

        {/* === RESUME FEATURED ENGINEERING PROJECTS === */}
        <div className="divide-y divide-[#f2efe9]/[0.08] border-y border-[#f2efe9]/[0.08]">
          {PORTFOLIO_DATA.resumeProjects.map((project) => {
            const isActive = activeResumeId === project.id;
            return (
              <motion.article
                key={project.id}
                onMouseEnter={() => {
                  setActiveResumeId(project.id);
                  soundEngine.playTick(450, 0.03, 0.015);
                }}
                onClick={() => setActiveResumeId(project.id)}
                className={`group cursor-pointer py-8 transition-colors duration-300 sm:px-5 ${
                  isActive ? 'bg-[#121215]/90' : 'hover:bg-[#121215]/40'
                }`}
              >
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#e8e0c8] uppercase">
                      <span>{project.index}</span>
                      <span className="h-px w-6 bg-[#e8e0c8]/40" />
                      <span className="text-[#a19e98]">{project.category}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#f2efe9] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-[#686661] uppercase">
                      {project.highlight}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-sm leading-relaxed text-[#a19e98] sm:text-[15px]">
                      {project.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                            isActive
                              ? 'border-[#e8e0c8]/35 bg-[#0b0b0c] text-[#e8e0c8]'
                              : 'border-[#f2efe9]/10 bg-[#0b0b0c]/70 text-[#a19e98]'
                          }`}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* === LIVE CLIENT WEBSITES (WITH VISUAL SHOWCASE & LIVE URLS) === */}
        <div className="mt-24">
          <div className="mb-12 flex flex-col justify-between gap-3 border-b border-[#f2efe9]/[0.08] pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#e8e0c8] uppercase">
                Live Client Websites
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#f2efe9] sm:text-3xl">
                Deployed Production Previews
              </h3>
            </div>
            <p className="font-mono text-xs tracking-[0.12em] text-[#686661] uppercase">
              Click any preview to visit live site
            </p>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {PORTFOLIO_DATA.liveProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="group grid grid-cols-1 items-center gap-8 border-b border-[#f2efe9]/[0.06] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
                >
                  <div className={`${isReversed ? 'lg:order-2' : 'lg:order-1'} lg:col-span-7`}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEngine.playTick(560, 0.05, 0.03)}
                      className="project-reveal-frame relative block aspect-[4/3] overflow-hidden rounded-sm border border-[#f2efe9]/10 bg-[#121215]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/50 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40"
                      />
                      <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#f2efe9]/20 bg-[#0b0b0c]/85 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#f2efe9] uppercase backdrop-blur-sm transition-colors group-hover:border-[#e8e0c8] group-hover:text-[#e8e0c8]">
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </a>
                  </div>

                  <div className={`${isReversed ? 'lg:order-1' : 'lg:order-2'} lg:col-span-5`}>
                    <p className="font-mono text-xs tracking-[0.12em] text-[#686661] uppercase">
                      {project.category}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f2efe9] sm:text-3xl">
                      {project.title}
                    </h4>
                    <p className="mt-4 text-sm leading-relaxed text-[#a19e98] sm:text-[15px]">
                      {project.description}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[#f2efe9]/10 bg-[#121215] px-3 py-1 font-mono text-[11px] text-[#a19e98]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <MagneticButton
                        href={project.url}
                        className="inline-flex items-center gap-2 rounded-full border border-[#f2efe9]/20 px-6 py-3 font-mono text-xs tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:border-[#e8e0c8] hover:bg-[#e8e0c8] hover:text-[#0b0b0c]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
