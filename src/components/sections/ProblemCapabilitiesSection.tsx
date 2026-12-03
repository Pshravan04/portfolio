import React, { useState } from 'react';
import { motion } from 'motion/react';
import { soundEngine } from '@/utils/sound';

interface ProblemCapabilitiesSectionProps {
  onNavigate: (href: string) => void;
}

const PROBLEM_CARDS = [
  {
    id: 'generic',
    title: 'GENERIC TEMPLATES',
    body: '"One-size-fits-all" never fits. When your website looks like every other template, visitors bounce and your brand blends into the noise.',
    elevated: false,
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#9c9a97]" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="32" cy="32" r="22" />
        <ellipse cx="32" cy="32" rx="11" ry="22" />
        <line x1="10" y1="32" x2="54" y2="32" />
      </svg>
    ),
  },
  {
    id: 'overload',
    title: 'SLOW & FRAGMENTED UX',
    body: 'Cluttered interfaces and sluggish load times cost conversions. Modern users expect responsive layouts, clean REST APIs, and instant interaction.',
    elevated: true,
    icon: (
      <svg viewBox="0 0 64 64" className="h-14 w-14 text-[#f3c6d3]" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="14" strokeDasharray="3 3" />
        <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-25 32 32)" />
        <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(25 32 32)" />
      </svg>
    ),
  },
  {
    id: 'static',
    title: 'INVISIBLE TO SEARCH',
    body: 'A great-looking site means nothing if nobody finds it. Without technical SEO, semantic structure, and Core Web Vitals optimization, growth stalls.',
    elevated: false,
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#9c9a97]" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="32" cy="32" r="22" />
        <line x1="16" y1="16" x2="48" y2="48" />
        <line x1="48" y1="16" x2="16" y2="48" />
        <circle cx="32" cy="32" r="8" />
      </svg>
    ),
  },
];

const CAPABILITY_LINES = [
  {
    id: 'mern',
    label: 'MERN STACK & NEXT.JS',
    hasDot: true,
    leftImg: '/assets/project-psmcodes.webp',
    rightImg: '/assets/project-realestate.webp',
  },
  {
    id: 'uiux',
    label: 'UI/UX & FRAMER DESIGN',
    hasDot: false,
    leftImg: '/assets/about-studio.webp',
    rightImg: '/assets/project-rtc.webp',
  },
  {
    id: 'cms',
    label: 'WORDPRESS & SHOPIFY',
    hasDot: true,
    leftImg: '/assets/project-rtc.webp',
    rightImg: '/assets/project-psmcodes.webp',
  },
  {
    id: 'seo',
    label: 'TECHNICAL SEO & AI WORKFLOWS',
    hasDot: true,
    leftImg: '/assets/project-realestate.webp',
    rightImg: '/assets/about-studio.webp',
  },
];

export const ProblemCapabilitiesSection: React.FC<ProblemCapabilitiesSectionProps> = ({
  onNavigate,
}) => {
  const [activeLine, setActiveLine] = useState<string>('uiux');

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        {/* Part A: Problem / Value Cards */}
        <div className="text-center">
          <h2 className="font-display text-[clamp(2.1rem,5vw,3.8rem)] leading-[0.95] tracking-tight text-[#f5f3ef] uppercase">
            THIS IS HOLDING
            <br />
            YOUR BRAND BACK
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-5 md:grid-cols-3">
          {PROBLEM_CARDS.map((card) => (
            <div
              key={card.id}
              className={`flex flex-col items-center border px-6 py-9 text-center transition-colors ${
                card.elevated
                  ? 'border-white/25 bg-[#121215] md:-my-3 md:py-12'
                  : 'border-white/12 bg-[#0d0d0f] hover:border-white/25'
              }`}
            >
              <div className="mb-6 flex h-16 items-center justify-center">{card.icon}</div>
              <h3 className="font-display text-lg tracking-wide text-[#f5f3ef] uppercase">
                {card.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#9c9a97] sm:text-[13px]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTick(540, 0.04, 0.025);
              onNavigate('#contact');
            }}
            className="rounded-full bg-[#f3c6d3] px-7 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0a0a0b] uppercase transition-transform hover:scale-105"
          >
            CHANGE IT NOW
          </button>
        </div>

        {/* Part B: Stacked Large Capabilities with Flanking Previews */}
        <div className="mt-24 space-y-3 sm:mt-32 sm:space-y-4">
          {CAPABILITY_LINES.map((line) => {
            const isActive = activeLine === line.id;
            return (
              <div
                key={line.id}
                onMouseEnter={() => {
                  setActiveLine(line.id);
                  soundEngine.playTick(440, 0.03, 0.015);
                }}
                onClick={() => setActiveLine(line.id)}
                className="relative flex cursor-pointer items-center justify-center py-1"
              >
                {/* Flanking preview thumbnails when active on md+ */}
                {isActive && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
                      animate={{ opacity: 1, scale: 1, rotate: -8 }}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute left-[4%] hidden h-16 w-16 overflow-hidden rounded-sm border border-white/20 shadow-xl md:block lg:left-[10%] lg:h-20 lg:w-20"
                    >
                      <img src={line.leftImg} alt="" className="h-full w-full object-cover" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85, rotate: 10 }}
                      animate={{ opacity: 1, scale: 1, rotate: 8 }}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute right-[4%] hidden h-16 w-16 overflow-hidden rounded-sm border border-white/20 shadow-xl md:block lg:right-[10%] lg:h-20 lg:w-20"
                    >
                      <img src={line.rightImg} alt="" className="h-full w-full object-cover" />
                    </motion.div>
                  </>
                )}

                <span
                  className={`inline-flex items-center gap-3 text-center font-display text-[clamp(1.75rem,4.6vw,3.7rem)] leading-none tracking-tight uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#f5f3ef]' : 'text-[#5c5a57] hover:text-[#9c9a97]'
                  }`}
                >
                  <span>{line.label}</span>
                  {line.hasDot && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f3c6d3] sm:h-3 sm:w-3" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
