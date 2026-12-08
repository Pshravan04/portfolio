import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';
import { ArrowUpRight, Search, Sparkles } from 'lucide-react';

const GOOGLE_SEARCH_URL = 'https://www.google.com/search?q=who+is+shravan+phutane%3F';

gsap.registerPlugin(ScrollTrigger);

export const TeamAboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordARef = useRef<HTMLSpanElement>(null);
  const wordBRef = useRef<HTMLSpanElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  const [hoveredExp, setHoveredExp] = useState<string | null>(null);

  // Subtle 3D tilt on studio image hover
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 20 });
  const tiltX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 20 });

  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (wordARef.current && wordBRef.current && sectionRef.current) {
        gsap.fromTo(
          wordARef.current,
          { x: '-12vw' },
          {
            x: '0vw',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          wordBRef.current,
          { x: '12vw' },
          {
            x: '0vw',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );
      }

      if (imageWrapRef.current && imageRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 84%',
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
  }, [prefersReduced]);

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleImageLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f3f0e7] px-[var(--gutter)] py-20 text-[#121212] sm:py-28"
    >
      {/* Kinetic Design × Code Header */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-center overflow-hidden py-8 sm:py-14">
        <div className="flex items-center font-display text-[clamp(2.8rem,11.5vw,11rem)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap">
          <span ref={wordARef} className="text-[#121212]">
            Design
          </span>
          <span className="px-[0.14em] font-extralight text-[#55524b]">×</span>
          <span
            ref={wordBRef}
            className="rounded-sm bg-[#121212] px-4 font-mono font-semibold tracking-[-0.08em] text-[#FDF9CF]"
          >
            Code
          </span>
        </div>
      </div>

      {/* Editorial About, Experience & Education Grid */}
      <div className="mx-auto mt-8 grid max-w-[1440px] grid-cols-1 gap-12 border-t border-[rgba(18,18,18,0.14)] pt-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Blur-to-Focus Narrative + 3D Tilt Studio Image */}
        <div className="lg:col-span-5">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">One Developer. Full Stack.</p>
              <a
                href="https://psmcodes.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#121212]/20 bg-[#121212] px-3 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#FDF9CF] uppercase transition-transform hover:scale-105"
              >
                <span>Co-Founder · PSMcodes</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-[#121212] sm:text-4xl">
              {PORTFOLIO_DATA.identity.aboutLead}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#55524b] sm:text-base">
              {PORTFOLIO_DATA.identity.aboutBody}
            </p>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
            onMouseMove={handleImageMove}
            onMouseLeave={handleImageLeave}
            className="group relative mt-8"
          >
            <div
              ref={imageWrapRef}
              className="relative overflow-hidden rounded-sm border border-[#121212]/20 bg-[#e8e3d6] shadow-sm transition-shadow duration-300 group-hover:shadow-xl"
            >
              <img
                ref={imageRef}
                src="/assets/about-studio.webp"
                alt="Shravan Phutane creative workspace"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#121212]/90 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#FDF9CF] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Studio · Mumbai
              </span>
            </div>
          </motion.div>

          {/* Interactive "Search Me on Google" Card */}
          <motion.a
            href={GOOGLE_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playTick(540, 0.04, 0.025)}
            initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-6 block rounded-sm border border-[#121212]/15 bg-[#e8e3d6]/65 p-5 transition-all duration-300 hover:border-[#121212] hover:bg-[#e8e3d6]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="eyebrow">Google Me</p>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[#55524b] transition-colors group-hover:text-[#121212]">
                <span>Open Search</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>

            {/* Search Bar Pill */}
            <div className="mt-3 flex items-center justify-between gap-3 rounded-full border border-[#121212]/20 bg-[#f3f0e7] px-4 py-2.5 shadow-2xs transition-colors group-hover:border-[#121212]">
              <div className="flex min-w-0 items-center gap-2.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-[#55524b]" />
                <span className="truncate font-mono text-xs font-medium text-[#121212]">
                  who is shravan phutane?
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FDF9CF]">
                Google
              </span>
            </div>

            {/* AI Overview Snippet */}
            <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#55524b]">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#121212]" />
              <p>
                Search my name on Google to explore my AI Overview, LinkedIn, Instagram, and public work across the web.
              </p>
            </div>
          </motion.a>
        </div>

        {/* Right: Interactive Experience Timeline + Education */}
        <div className="lg:col-span-7">
          <p className="eyebrow">Experience</p>
          <div className="mt-6 divide-y divide-[rgba(18,18,18,0.14)] border-y border-[rgba(18,18,18,0.14)]">
            {PORTFOLIO_DATA.experience.map((exp, idx) => {
              const isHovered = hoveredExp === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => {
                    setHoveredExp(exp.id);
                    soundEngine.playTick(440, 0.03, 0.015);
                  }}
                  onMouseLeave={() => setHoveredExp(null)}
                  className={`grid grid-cols-1 gap-3 py-6 transition-colors duration-300 sm:grid-cols-12 sm:gap-6 sm:px-3 ${
                    isHovered ? 'bg-[#e8e3d6]/65' : ''
                  }`}
                >
                  <div className="sm:col-span-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors duration-200 ${
                        isHovered
                          ? 'bg-[#121212] text-[#FDF9CF]'
                          : 'bg-[#e8e3d6] text-[#121212]'
                      }`}
                    >
                      {exp.current && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                      )}
                      {exp.period}
                    </span>
                    <h3
                      className={`mt-2 font-display text-xl font-bold tracking-tight text-[#121212] transition-transform duration-300 ${
                        isHovered ? 'translate-x-2' : ''
                      }`}
                    >
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>{exp.company}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h3>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="font-mono text-xs font-semibold text-[#121212]">{exp.role}</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#55524b]">
                      {exp.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                              isHovered ? 'bg-[#121212]' : 'bg-[#121212]/40'
                            }`}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Education */}
          <p className="eyebrow mt-10">Education</p>
          <div className="mt-5 grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-sm border border-[#121212]/15 bg-[#e8e3d6]/60 p-5 transition-all duration-300 hover:border-[#121212] hover:bg-[#e8e3d6]"
              >
                <span className="inline-block rounded-full bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#FDF9CF] uppercase">
                  {edu.credential}
                </span>
                <h4 className="mt-2.5 font-display text-lg font-bold text-[#121212] transition-transform duration-200 group-hover:translate-x-1">
                  {edu.institution}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#55524b]">{edu.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
