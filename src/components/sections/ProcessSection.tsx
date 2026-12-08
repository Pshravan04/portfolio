import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Compass, Gauge, Maximize2, Orbit, Pause, Play } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';
import type { SolarPlanetStep } from './SolarSystemScene';

const LazySolarSystemScene = lazy(() =>
  import('./SolarSystemScene').then((m) => ({ default: m.SolarSystemScene }))
);

gsap.registerPlugin(ScrollTrigger);

const SOLAR_STEPS: SolarPlanetStep[] = [
  {
    num: '01',
    title: 'Briefing',
    planetName: 'Mercury · Discovery Orbit',
    orbitLabel: 'INNER ORBIT · 0.39 AU',
    desc: 'Listening closely. What should the website or app achieve, who should it reach, and what makes it unforgettable?',
    duration: '1–2 days',
    deliverables: ['Scope & Goals', 'Audience Mapping', 'Technical Audit'],
    color: '#e8dcc2',
    accentColor: '#9c927d',
    orbitRadius: 3.1,
    planetRadius: 0.44,
    initialAngle: 0.5,
    orbitSpeed: 1.35,
    planetType: 'mercury',
  },
  {
    num: '02',
    title: 'Concept',
    planetName: 'Neptune · Strategy & Flow',
    orbitLabel: 'ORBIT 02 · 0.72 AU',
    desc: 'An architecture and visual direction that sticks—never a generic template. Information hierarchy, sitemap, and interactive mood.',
    duration: '3–5 days',
    deliverables: ['Site Architecture', 'Visual Direction', 'Interactive Concept'],
    color: '#5b4bff',
    accentColor: '#25199e',
    orbitRadius: 4.5,
    planetRadius: 0.58,
    initialAngle: 2.4,
    orbitSpeed: 1.0,
    hasMoon: true,
    planetType: 'neptune',
  },
  {
    num: '03',
    title: 'Design',
    planetName: 'Saturn · Figma & Motion',
    orbitLabel: 'ORBIT 03 · 1.52 AU',
    desc: 'Figma wireframes, interactive prototypes, and micro-motion agreed upon before a single line of production code is written.',
    duration: '1–2 weeks',
    deliverables: ['Figma Design System', 'Responsive UI/UX', 'Motion Prototypes'],
    color: '#FDF9CF',
    accentColor: '#c9b83e',
    orbitRadius: 6.2,
    planetRadius: 0.74,
    initialAngle: 4.1,
    orbitSpeed: 0.76,
    hasRings: true,
    planetType: 'saturn',
  },
  {
    num: '04',
    title: 'Build',
    planetName: 'Mars · Engineering Core',
    orbitLabel: 'ORBIT 04 · 2.40 AU',
    desc: 'Crafted by hand in MERN, Next.js, WordPress, or Shopify. Fast, accessible, and engineered with clean, scalable architecture.',
    duration: '2–4 weeks',
    deliverables: ['Full-Stack MERN / Next.js', 'GSAP & Three.js', 'Clean REST APIs'],
    color: '#ff5b2e',
    accentColor: '#9e2a0c',
    orbitRadius: 7.9,
    planetRadius: 0.64,
    initialAngle: 5.5,
    orbitSpeed: 0.58,
    hasMoon: true,
    planetType: 'mars',
  },
  {
    num: '05',
    title: 'Launch',
    planetName: 'Terra · Orbit & Scale',
    orbitLabel: 'OUTER ORBIT · 3.80 AU',
    desc: 'Deployed to Vercel, Netlify, or Render with technical SEO, Core Web Vitals tuning, analytics, and ongoing support.',
    duration: '1–2 days',
    deliverables: ['Cloud Deployment', 'Technical SEO', 'Performance & Handover'],
    color: '#34d399',
    accentColor: '#136f50',
    orbitRadius: 9.6,
    planetRadius: 0.7,
    initialAngle: 1.3,
    orbitSpeed: 0.44,
    planetType: 'earth',
  },
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activePreviewIndex, setActivePreviewIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);

  // Sync GSAP ScrollTrigger to drive orbital scroll progress
  useEffect(() => {
    if (prefersReduced || !stageWrapRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stageWrapRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 0.4,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Escape key resets zoom back to full solar system overview
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedIndex !== null) {
        setSelectedIndex(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const handleSelectPlanet = (idx: number | null) => {
    setSelectedIndex(idx);
    if (idx !== null) {
      setActivePreviewIndex(idx);
    }
  };

  const displayIdx = selectedIndex ?? activePreviewIndex;
  const activeStep = SOLAR_STEPS[displayIdx];

  const handleStepNav = (dir: -1 | 1) => {
    soundEngine.playTick(540, 0.04, 0.025);
    const next = (displayIdx + dir + SOLAR_STEPS.length) % SOLAR_STEPS.length;
    handleSelectPlanet(next);
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121212] px-[var(--gutter)] py-20 text-[#f3f0e7] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#FDF9CF]/80 uppercase">
              <span className="mr-2">//</span>From Idea to Launch
            </p>
            <h2 className="mt-3 font-display text-[clamp(3.2rem,9.5vw,8.5rem)] leading-[0.86] font-extrabold tracking-[-0.06em] text-[#FDF9CF]">
              The Way.
            </h2>
          </div>

          <p className="max-w-sm font-mono text-[11px] leading-relaxed text-[#d6d3cd]/75">
            Explore the 5-planet orbit. Click any planet to zoom in and inspect how each phase moves your product from concept to launch.
          </p>
        </header>

        {/* === Sketch-Inspired 2-Column 3D Solar System + Mission Detail Card === */}
        <div
          ref={stageWrapRef}
          className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Left: Interactive 3D Three.js Solar System */}
          <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-sm border border-white/15 bg-[#0b0b0e] sm:min-h-[480px] lg:col-span-7 lg:min-h-[580px] xl:col-span-8">
            {/* Top HUD Bar */}
            <div className="pointer-events-none absolute top-0 right-0 left-0 z-20 flex items-center justify-between gap-2 p-3.5 sm:p-5">
              <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[#FDF9CF] uppercase backdrop-blur-md">
                <Orbit className="h-3.5 w-3.5 text-[#FDF9CF]" />
                <span>
                  {selectedIndex !== null
                    ? `LOCKED · ${activeStep.num} ${activeStep.title}`
                    : 'SOLAR ORBIT · 5 PHASES'}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(480, 0.035, 0.02);
                    setIsPaused((p) => !p);
                  }}
                  aria-label={isPaused ? 'Resume orbit' : 'Pause orbit'}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121212]/80 px-2.5 py-1 font-mono text-[10px] text-[#f3f0e7] backdrop-blur-md transition-colors hover:border-[#FDF9CF]/60 hover:text-[#FDF9CF]"
                >
                  {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  <span className="hidden sm:inline">{isPaused ? 'Play' : 'Pause'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(540, 0.035, 0.02);
                    setSpeedMultiplier((s) => (s === 1 ? 2.5 : 1));
                  }}
                  aria-label="Toggle orbit speed"
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] backdrop-blur-md transition-colors ${
                    speedMultiplier > 1
                      ? 'border-[#FDF9CF] bg-[#FDF9CF]/15 text-[#FDF9CF]'
                      : 'border-white/15 bg-[#121212]/80 text-[#f3f0e7] hover:border-[#FDF9CF]/60'
                  }`}
                >
                  <Gauge className="h-3 w-3" />
                  <span>{speedMultiplier === 1 ? '1×' : '2.5×'}</span>
                </button>

                {selectedIndex !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(440, 0.04, 0.025);
                      handleSelectPlanet(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#FDF9CF]/40 bg-[#FDF9CF] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#121212] uppercase transition-transform hover:scale-105"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Overview</span>
                  </button>
                )}
              </div>
            </div>

            {/* 3D Canvas */}
            <div className="relative flex-1">
              <Suspense
                fallback={
                  <div className="flex h-full min-h-[380px] items-center justify-center font-mono text-xs text-[#FDF9CF]/60">
                    Initializing 3D Solar System...
                  </div>
                }
              >
                <LazySolarSystemScene
                  steps={SOLAR_STEPS}
                  selectedIndex={selectedIndex}
                  onSelectIndex={handleSelectPlanet}
                  scrollProgress={scrollProgress}
                  isPaused={isPaused}
                  speedMultiplier={speedMultiplier}
                  prefersReduced={prefersReduced}
                />
              </Suspense>
            </div>

            {/* Bottom Quick-Select Planet Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#121212]/85 px-3.5 py-3 backdrop-blur-md sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {SOLAR_STEPS.map((step, idx) => {
                  const isActive = selectedIndex === idx;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(500 + idx * 40, 0.04, 0.025);
                        handleSelectPlanet(isActive ? null : idx);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] transition-all sm:text-[11px] ${
                        isActive
                          ? 'bg-[#FDF9CF] font-semibold text-[#121212]'
                          : 'border border-white/15 bg-white/[0.04] text-[#d6d3cd] hover:border-[#FDF9CF]/50 hover:text-[#FDF9CF]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: step.color }}
                      />
                      <span>
                        {step.num} · {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden font-mono text-[10px] text-white/45 xl:inline">
                {selectedIndex !== null
                  ? 'Drag 360° to inspect planet · Esc to reset'
                  : 'Drag 360° to orbit · Click planet to zoom'}
              </span>
            </div>
          </div>

          {/* Right: Mission Detail Card (matching user's sketch right panel) */}
          <aside className="flex flex-col justify-between rounded-sm border border-white/15 bg-white/[0.03] p-6 sm:p-8 lg:col-span-5 xl:col-span-4">
            <div>
              {/* Card Top Meta */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#FDF9CF]/85 uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  <span>{activeStep.orbitLabel}</span>
                </span>
                <span className="rounded-full border border-[#FDF9CF]/30 bg-[#FDF9CF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#FDF9CF]">
                  {activeStep.duration}
                </span>
              </div>

              {/* Animated Planet Phase Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8, filter: 'blur(4px)' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
                      style={{ backgroundColor: activeStep.color, color: activeStep.color }}
                    />
                    <span className="font-mono text-xs text-[#d6d3cd]/80">
                      {activeStep.planetName}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FDF9CF] sm:text-5xl">
                    {activeStep.num}. {activeStep.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#e9e6dc]/85 sm:text-base">
                    {activeStep.desc}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                      Phase Deliverables
                    </p>
                    <ul className="mt-3 space-y-2">
                      {activeStep.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 font-mono text-xs text-[#f3f0e7]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: activeStep.color }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Phase List + Prev/Next Controls */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="mb-4 grid grid-cols-5 gap-1.5">
                {SOLAR_STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(500 + idx * 40, 0.04, 0.02);
                      handleSelectPlanet(idx);
                    }}
                    title={`${s.num} ${s.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      displayIdx === idx
                        ? 'bg-[#FDF9CF]'
                        : 'bg-white/15 hover:bg-white/35'
                    }`}
                    aria-label={`Zoom to ${s.title}`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleStepNav(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-mono text-[11px] text-[#f3f0e7] transition-colors hover:border-[#FDF9CF] hover:text-[#FDF9CF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>

                {selectedIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(440, 0.04, 0.02);
                      handleSelectPlanet(null);
                    }}
                    className="font-mono text-[10px] tracking-wider text-white/60 uppercase underline-offset-4 hover:text-[#FDF9CF] hover:underline"
                  >
                    Reset Orbit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(600, 0.05, 0.03);
                      handleSelectPlanet(displayIdx);
                    }}
                    className="font-mono text-[10px] tracking-wider text-[#FDF9CF] uppercase underline-offset-4 hover:underline"
                  >
                    Zoom In ↗
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleStepNav(1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF9CF] px-4 py-2 font-mono text-[11px] font-semibold text-[#121212] transition-transform hover:scale-105"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Skills & Tools Matrix */}
        <div className="mt-20 border-t border-white/15 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#FDF9CF]/80 uppercase">
                <span className="mr-2">//</span>Stack &amp; Tools
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-[#FDF9CF] sm:text-5xl">
                Technologies I Build With.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#d6d3cd]/80 sm:text-sm">
              From full-stack MERN architecture and custom CMS storefronts to UI/UX design, SEO, and cloud deployment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-sm border border-white/15 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-[#FDF9CF]/45 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#FDF9CF]/25 bg-[#FDF9CF]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FDF9CF]">
                      {cat.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-white/45 uppercase">
                      {cat.items.length} tools
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#FDF9CF]">
                    {cat.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#d6d3cd]/85 sm:text-[13px]">
                    {cat.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="cursor-default rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 font-mono text-xs text-[#f3f0e7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDF9CF] hover:bg-[#FDF9CF] hover:text-[#121212]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
