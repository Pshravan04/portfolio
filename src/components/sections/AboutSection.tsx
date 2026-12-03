import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current && imageRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          imageRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[#f2efe9]/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#f2efe9]/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#e8e0c8] uppercase">
              01 / ABOUT &amp; EXPERIENCE
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-[#f2efe9] uppercase">
              Concept to Deployment
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.14em] text-[#686661] uppercase">
            Mumbai, India · MERN &amp; UI/UX
          </p>
        </div>

        {/* Bio + Studio Image */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/2] overflow-hidden rounded-sm border border-[#f2efe9]/10 bg-[#121215]"
            >
              <img
                ref={imageRef}
                src="/assets/about-studio.webp"
                alt="Shravan Phutane creative workspace and monitor"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 rounded-full border border-[#f2efe9]/15 bg-[#0b0b0c]/75 px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#e8e0c8] uppercase backdrop-blur-sm">
                Studio Workspace
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-display text-xl leading-snug font-medium text-[#f2efe9] sm:text-2xl">
              {PORTFOLIO_DATA.identity.aboutLead}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-[#a19e98] sm:text-base">
              {PORTFOLIO_DATA.identity.aboutBody}
            </p>

            {/* Verified Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#f2efe9]/10 pt-8">
              {PORTFOLIO_DATA.identity.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl font-semibold tracking-tight text-[#e8e0c8] sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] leading-snug tracking-[0.12em] text-[#686661] uppercase sm:text-[11px]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline & Education */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-[#f2efe9]/[0.08] pt-14 lg:grid-cols-12 lg:gap-16">
          {/* Experience */}
          <div className="lg:col-span-8">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#e8e0c8] uppercase">
              Experience
            </h3>
            <div className="mt-6 divide-y divide-[#f2efe9]/[0.08] border-y border-[#f2efe9]/[0.08]">
              {PORTFOLIO_DATA.experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-4">
                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      )}
                      <span className="font-mono text-xs tracking-[0.12em] text-[#e8e0c8] uppercase">
                        {exp.period}
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-lg font-semibold text-[#f2efe9]">
                      {exp.company}
                    </div>
                  </div>
                  <div className="sm:col-span-8">
                    <div className="font-mono text-xs tracking-[0.1em] text-[#a19e98] uppercase">
                      {exp.role}
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#a19e98]">
                      {exp.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e8e0c8]/60" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#e8e0c8] uppercase">
              Education &amp; Certifications
            </h3>
            <div className="mt-6 space-y-4">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-sm border border-[#f2efe9]/10 bg-[#121215]/70 p-5"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#e8e0c8] uppercase">
                    {edu.credential}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-[#f2efe9]">
                    {edu.institution}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#a19e98]">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
