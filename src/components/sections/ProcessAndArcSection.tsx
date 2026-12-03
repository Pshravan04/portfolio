import React from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

interface ProcessAndArcSectionProps {
  onNavigate: (href: string) => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'DISCOVER',
    desc: 'Deep dive into your goals, audience, and technical architecture before writing a single line of code.',
  },
  {
    num: '02',
    title: 'DESIGN',
    desc: 'Craft user-focused Figma wireframes, editorial typography, and interactive Framer prototypes.',
  },
  {
    num: '03',
    title: 'DEVELOP',
    desc: 'Build scalable MERN, Next.js, WordPress, or Shopify Liquid solutions with clean REST APIs.',
  },
  {
    num: '04',
    title: 'OPTIMIZE',
    desc: 'Tune Core Web Vitals, database queries, responsive breakpoints, and technical SEO.',
  },
  {
    num: '05',
    title: 'DEPLOY',
    desc: 'Ship smoothly to Vercel, Netlify, Render, or cloud hosting with AI-powered workflows.',
  },
];

const ARC_CARDS = [
  { img: '/assets/project-psmcodes.webp', label: 'PSMcodes', rot: '-18deg', y: '38px' },
  { img: '/assets/about-studio.webp', label: 'Studio', rot: '-11deg', y: '14px' },
  { img: '/assets/project-realestate.webp', label: 'Real Estate', rot: '-4deg', y: '2px' },
  { img: '/assets/project-rtc.webp', label: 'RTC Sweets', rot: '4deg', y: '2px' },
  { img: '/assets/project-psmcodes.webp', label: 'Agency CRM', rot: '11deg', y: '14px' },
  { img: '/assets/project-realestate.webp', label: 'Mayur99', rot: '18deg', y: '38px' },
];

export const ProcessAndArcSection: React.FC<ProcessAndArcSectionProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden">
      {/* Part A: HOW I WORK (01 - 05 Dotted Timeline) */}
      <div className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-24">
        <h2 className="text-center font-display text-[clamp(2.2rem,5vw,3.6rem)] tracking-tight text-[#f5f3ef] uppercase">
          HOW I WORK
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={step.num} className="relative flex flex-col items-center text-center">
              {/* Oversized Blush-Pink Numeral */}
              <span className="font-display text-5xl tracking-tight text-[#f3c6d3] sm:text-6xl">
                {step.num}
              </span>

              {/* Dotted Connector Line + Node */}
              <div className="relative my-4 flex w-full items-center justify-center">
                <div
                  aria-hidden="true"
                  className="hidden h-px w-full border-t-2 border-dotted border-white/25 lg:block"
                />
                <span className="relative z-10 h-3.5 w-3.5 rounded-full bg-[#f3c6d3] ring-4 ring-[#0a0a0b]" />
                {idx < PROCESS_STEPS.length - 1 && (
                  <span className="sr-only">to</span>
                )}
              </div>

              <h3 className="font-display text-base tracking-wide text-[#f5f3ef] uppercase">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-[#9c9a97]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Curved Radial Arc Showcase + 3-Column Metrics */}
      <div className="rebel-grid-bg border-y border-white/12 pt-16 sm:pt-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          {/* Curved Fan of Cards */}
          <div className="flex flex-wrap items-center justify-center gap-3 pb-10 sm:flex-nowrap sm:gap-4 sm:pb-14">
            {ARC_CARDS.map((card, i) => (
              <motion.a
                key={`${card.label}-${i}`}
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playTick(500, 0.04, 0.02);
                  onNavigate('#projects');
                }}
                whileHover={{ y: -10, scale: 1.06 }}
                transition={{ duration: 0.25 }}
                style={{
                  transform: `rotate(${card.rot}) translateY(${card.y})`,
                }}
                className="group relative h-28 w-24 shrink-0 overflow-hidden rounded-sm border border-white/20 bg-[#111113] shadow-2xl sm:h-40 sm:w-32 md:h-48 md:w-40"
              >
                <img
                  src={card.img}
                  alt={card.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 font-mono text-[9px] tracking-wider text-[#f5f3ef] uppercase">
                  {card.label}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Centered Title & Pill CTA */}
          <div className="pb-16 pt-6 text-center sm:pb-20">
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] tracking-tight text-[#f5f3ef] uppercase">
              CREATIONS IN ACTION
            </h2>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTick(540, 0.04, 0.025);
                  onNavigate('#projects');
                }}
                className="rounded-full bg-[#f3c6d3] px-7 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0a0a0b] uppercase transition-transform hover:scale-105"
              >
                EXPLORE PROJECTS
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Metrics Bar (matching +57% / +38% / +100K) */}
        <div className="border-t border-white/12 bg-[#0a0a0b]/85">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-white/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PORTFOLIO_DATA.identity.metrics.map((metric) => (
              <div key={metric.label} className="px-6 py-10 text-center">
                <div className="font-display text-5xl tracking-tight text-[#f5f3ef] sm:text-6xl">
                  {metric.value}
                </div>
                <p className="mx-auto mt-2 max-w-[200px] text-xs leading-relaxed text-[#9c9a97]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
