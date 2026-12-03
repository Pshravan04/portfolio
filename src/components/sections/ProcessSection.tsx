import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface PathNode {
  num: string;
  title: string;
  desc: string;
  duration: string;
  // Percentage coordinates on the 1200x1500 SVG canvas
  xPct: number;
  yPct: number;
  align: 'right' | 'left';
  threshold: number;
}

const PATH_NODES: PathNode[] = [
  {
    num: '01',
    title: 'Briefing',
    desc: 'Listening closely. What should the website or app achieve, and who should it reach?',
    duration: '1–2 days',
    xPct: 29,
    yPct: 24,
    align: 'right',
    threshold: 0.22,
  },
  {
    num: '02',
    title: 'Concept',
    desc: 'An architecture and visual direction that sticks—never a generic template.',
    duration: '3–5 days',
    xPct: 68,
    yPct: 45,
    align: 'right',
    threshold: 0.44,
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Figma wireframes, interactive prototypes, and motion agreed upon before coding.',
    duration: '1–2 weeks',
    xPct: 30,
    yPct: 66,
    align: 'left',
    threshold: 0.64,
  },
  {
    num: '04',
    title: 'Build',
    desc: 'Crafted by hand in MERN, Next.js, WordPress, or Shopify. Fast, accessible, and clean.',
    duration: '2–4 weeks',
    xPct: 57,
    yPct: 66,
    align: 'right',
    threshold: 0.78,
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Deployed to Vercel, Netlify, or Render with technical SEO and ongoing support.',
    duration: '1–2 days',
    xPct: 47,
    yPct: 89,
    align: 'left',
    threshold: 0.94,
  },
];

// Winding vertical SVG path with organic loops passing near each node
const WINDING_PATH_D =
  'M 175 40 C 175 160, 480 230, 475 140 C 470 50, 310 60, 325 210 C 335 300, 348 330, 348 360 C 348 410, 220 440, 235 530 C 250 610, 560 570, 680 580 C 780 590, 740 490, 690 500 C 640 510, 660 590, 750 610 C 830 630, 816 660, 816 675 C 816 740, 420 790, 370 910 C 345 965, 360 990, 360 990 C 360 1070, 540 1100, 650 1045 C 710 1015, 684 990, 684 990 C 684 930, 564 950, 564 1140 L 564 1335';

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const riderRef = useRef<SVGGElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [progress, setProgress] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1
      : 0
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (!trailRef.current) return;
      const path = trailRef.current;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      ScrollTrigger.create({
        trigger: '.process-map-wrap',
        start: 'top 65%',
        end: 'bottom 70%',
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          path.style.strokeDashoffset = `${len * (1 - p)}`;
          if (riderRef.current) {
            const pt = path.getPointAtLength(len * p);
            riderRef.current.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
          }
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      if (!mobileTrackRef.current) return;
      ScrollTrigger.create({
        trigger: mobileTrackRef.current,
        start: 'top 72%',
        end: 'bottom 68%',
        scrub: 0.25,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121212] px-[var(--gutter)] py-24 text-[#f3f0e7] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <header>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#FDF9CF]/80 uppercase">
            <span className="mr-2">//</span>From Idea to Launch
          </p>
          <h2 className="mt-3 font-display text-[clamp(3.2rem,10vw,9.5rem)] leading-[0.86] font-extrabold tracking-[-0.06em] text-[#FDF9CF]">
            The Way.
          </h2>
        </header>

        {/* === DESKTOP: Winding Looping Vertical SVG Path + Milestone Nodes === */}
        <div className="process-map-wrap relative mx-auto mt-8 hidden h-[1350px] w-full max-w-[1200px] lg:block">
          <svg
            viewBox="0 0 1200 1500"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Unvisited dotted route */}
            <path
              d={WINDING_PATH_D}
              stroke="rgba(253, 249, 207, 0.28)"
              strokeWidth="2.5"
              strokeDasharray="2 9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Glowing drawn trail */}
            <path
              ref={trailRef}
              d={WINDING_PATH_D}
              stroke="#FDF9CF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(253, 249, 207, 0.6))' }}
            />
            {/* Pulsing Rider at leading edge */}
            <g ref={riderRef} transform="translate(175, 40)">
              <circle r="22" fill="rgba(253, 249, 207, 0.2)" className="animate-ping" />
              <circle
                r="8"
                fill="#FDF9CF"
                style={{ filter: 'drop-shadow(0 0 10px #FDF9CF)' }}
              />
            </g>
          </svg>

          {/* 5 Milestone Nodes */}
          {PATH_NODES.map((node) => {
            const reached = progress >= node.threshold;
            return (
              <div
                key={node.num}
                style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                {/* Circle Marker on Path */}
                <span
                  className={`block h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                    reached
                      ? 'scale-110 border-[#FDF9CF] bg-[#FDF9CF] shadow-[0_0_16px_rgba(253,249,207,0.75)]'
                      : 'border-[#FDF9CF]/50 bg-[#121212]'
                  }`}
                />

                {/* Milestone Copy */}
                <div
                  className={`absolute top-1/2 w-[260px] -translate-y-1/2 transition-opacity duration-500 ${
                    reached ? 'opacity-100' : 'opacity-30'
                  } ${
                    node.align === 'right'
                      ? 'left-8 text-left'
                      : 'right-8 text-right'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#FDF9CF]/80">{node.num}</span>
                  <h3 className="mt-1 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FDF9CF]">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#e9e6dc]/85">{node.desc}</p>
                  <span className="mt-2.5 inline-block font-mono text-[10px] text-[#FDF9CF]/65">
                    {node.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* === MOBILE / TABLET: Scroll-Driven Vertical Trail & Milestone Nodes === */}
        <div ref={mobileTrackRef} className="relative mt-12 pl-8 lg:hidden">
          {/* Dotted Background Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-0 border-l-2 border-dotted border-[#FDF9CF]/25"
          />
          {/* Glowing Drawn Trail */}
          <div
            aria-hidden="true"
            style={{ height: `${Math.min(100, progress * 100)}%` }}
            className="absolute top-2 left-[10px] w-[3px] rounded-full bg-[#FDF9CF] shadow-[0_0_10px_rgba(253,249,207,0.7)]"
          />
          {/* Pulsing Rider Dot */}
          <div
            aria-hidden="true"
            style={{ top: `${Math.min(98, progress * 100)}%` }}
            className="absolute left-[11px] -translate-x-1/2 -translate-y-1/2"
          >
            <span className="absolute -inset-2 animate-ping rounded-full bg-[#FDF9CF]/30" />
            <span className="relative block h-3 w-3 rounded-full bg-[#FDF9CF] shadow-[0_0_10px_#FDF9CF]" />
          </div>

          <ol className="space-y-8">
            {PATH_NODES.map((node, idx) => {
              const reached = progress >= idx / (PATH_NODES.length - 1) - 0.05;
              return (
                <li
                  key={node.num}
                  className={`relative transition-opacity duration-400 ${
                    reached ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <span
                    className={`absolute -left-[28px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                      reached
                        ? 'scale-110 border-[#FDF9CF] bg-[#FDF9CF] shadow-[0_0_12px_rgba(253,249,207,0.7)]'
                        : 'border-[#FDF9CF]/50 bg-[#121212]'
                    }`}
                  />
                  <span className="font-mono text-[10px] text-[#FDF9CF]/75">{node.num}</span>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#FDF9CF]">
                    {node.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">{node.desc}</p>
                  <span className="mt-1.5 inline-block font-mono text-[10px] text-[#FDF9CF]/60">
                    {node.duration}
                  </span>
                </li>
              );
            })}
          </ol>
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
