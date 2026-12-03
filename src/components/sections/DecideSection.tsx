import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DecisionStep {
  num: string;
  label: string;
  size: string;
  weight: string;
  spacing: string;
  leading: string;
  colorHex: string;
  underlinePct: number;
  dims: string;
  fontSizeCss: string;
  fontWeightNum: number;
  letterSpacingCss: string;
  lineHeightCss: string;
  cursorA: { x: number; y: number };
  cursorB: { x: number; y: number };
}

const DECISIONS: DecisionStep[] = [
  {
    num: '00',
    label: 'Draft',
    size: '42',
    weight: '400',
    spacing: '0%',
    leading: '140%',
    colorHex: '#55524b',
    underlinePct: 0,
    dims: '980 × 180',
    fontSizeCss: 'clamp(1.7rem, 3.4vw, 2.7rem)',
    fontWeightNum: 400,
    letterSpacingCss: '0em',
    lineHeightCss: '1.38',
    cursorA: { x: 14, y: 82 },
    cursorB: { x: 40, y: 12 },
  },
  {
    num: '01',
    label: 'Scale',
    size: '68',
    weight: '500',
    spacing: '-2.0%',
    leading: '122%',
    colorHex: '#121212',
    underlinePct: 0,
    dims: '1120 × 230',
    fontSizeCss: 'clamp(2.1rem, 4.2vw, 3.5rem)',
    fontWeightNum: 500,
    letterSpacingCss: '-0.02em',
    lineHeightCss: '1.22',
    cursorA: { x: 18, y: 86 },
    cursorB: { x: 52, y: 18 },
  },
  {
    num: '02',
    label: 'Weight',
    size: '88',
    weight: '700',
    spacing: '-3.5%',
    leading: '108%',
    colorHex: '#121212',
    underlinePct: 0,
    dims: '1260 × 275',
    fontSizeCss: 'clamp(2.4rem, 4.9vw, 4.1rem)',
    fontWeightNum: 700,
    letterSpacingCss: '-0.035em',
    lineHeightCss: '1.08',
    cursorA: { x: 12, y: 88 },
    cursorB: { x: 48, y: 24 },
  },
  {
    num: '03',
    label: 'Rhythm',
    size: '104',
    weight: '760',
    spacing: '-4.8%',
    leading: '98%',
    colorHex: '#121212',
    underlinePct: 24,
    dims: '1360 × 305',
    fontSizeCss: 'clamp(2.6rem, 5.4vw, 4.5rem)',
    fontWeightNum: 700,
    letterSpacingCss: '-0.048em',
    lineHeightCss: '0.98',
    cursorA: { x: 10, y: 87 },
    cursorB: { x: 56, y: 14 },
  },
  {
    num: '04',
    label: 'Accent',
    size: '112',
    weight: '790',
    spacing: '-5.4%',
    leading: '94%',
    colorHex: '#FDF9CF',
    underlinePct: 58,
    dims: '1402 × 316',
    fontSizeCss: 'clamp(2.75rem, 5.7vw, 4.8rem)',
    fontWeightNum: 800,
    letterSpacingCss: '-0.054em',
    lineHeightCss: '0.94',
    cursorA: { x: 8, y: 88 },
    cursorB: { x: 58, y: 12 },
  },
  {
    num: '05',
    label: 'Details',
    size: '116',
    weight: '798',
    spacing: '-5.8%',
    leading: '92%',
    colorHex: '#FDF9CF',
    underlinePct: 100,
    dims: '1417 × 321',
    fontSizeCss: 'clamp(2.8rem, 5.9vw, 5rem)',
    fontWeightNum: 800,
    letterSpacingCss: '-0.058em',
    lineHeightCss: '0.92',
    cursorA: { x: 7, y: 88 },
    cursorB: { x: 60, y: 12 },
  },
];

export const DecideSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [stepIndex, setStepIndex] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 5
      : 0
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (!sectionRef.current || !pinRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=160%',
        pin: pinRef.current,
        scrub: 0.35,
        onUpdate: (self) => {
          setStepIndex(Math.min(5, Math.floor(self.progress * 6)));
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 55%',
        scrub: 0.35,
        onUpdate: (self) => {
          setStepIndex(Math.min(5, Math.floor(self.progress * 6)));
        },
      });
    });

    return () => mm.revert();
  }, []);

  const current = DECISIONS[stepIndex];

  return (
    <section id="decide" ref={sectionRef} className="decide-canvas-bg relative text-[#e9e6dc]">
      <div
        ref={pinRef}
        className="mx-auto flex min-h-svh max-w-[1440px] flex-col justify-between px-[var(--gutter)] pt-22 pb-6"
      >
        {/* Top Row: // HOW I THINK + Decision 05 [Draft] [Details] */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-3">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#8d897e] uppercase">
            <span className="mr-2 text-[#FDF9CF]">//</span>HOW I THINK
          </p>

          <div className="flex items-center gap-2 font-mono text-xs text-[#8d897e]">
            <span>
              Decision <b className="text-white">{current.num}</b>
            </span>
            <button
              type="button"
              onClick={() => setStepIndex(0)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                stepIndex === 0
                  ? 'bg-[#FDF9CF] text-[#0b0b0c]'
                  : 'bg-[#2a2a2e] text-[#d6d3cd] hover:bg-[#36363c]'
              }`}
            >
              Draft
            </button>
            <button
              type="button"
              onClick={() => setStepIndex(5)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                stepIndex === 5
                  ? 'bg-[#FDF9CF] text-[#0b0b0c]'
                  : 'bg-[#2a2a2e] text-[#d6d3cd] hover:bg-[#36363c]'
              }`}
            >
              {current.label === 'Draft' ? 'Details' : current.label}
            </button>
          </div>
        </header>

        {/* Main Workspace: Light Paper Artboard (Left) + Dark Inspector Panel (Right) */}
        <div className="my-auto grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Figma Artboard Container */}
          <div className="flex flex-col lg:col-span-9">
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-[#8d897e]">
              <svg viewBox="0 0 12 12" className="h-3 w-3 stroke-current" fill="none">
                <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" strokeWidth="1.2" />
              </svg>
              <span className="text-[#d6d3cd]">manifest</span>
              <span className="text-[#6f6d6a]">Desktop · 1440</span>
            </div>

            {/* Cream Artboard matching screenshot */}
            <div className="relative flex min-h-[360px] flex-1 items-center justify-center overflow-hidden rounded-[2px] bg-[#f3f0e7] px-6 py-14 text-[#121212] sm:min-h-[440px] sm:px-12">
              {/* Selection Bounding Box */}
              <div className="relative w-full border border-[#121212]/45 px-4 py-4 sm:px-6 sm:py-5">
                {/* 4 Corner Handles */}
                <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#121212] bg-[#FDF9CF]" />
                <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#121212] bg-[#FDF9CF]" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#121212] bg-[#FDF9CF]" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#121212] bg-[#FDF9CF]" />

                {/* Bottom-Center Dimension Badge */}
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-xs bg-[#121212] px-2 py-0.5 font-mono text-[10px] font-medium text-[#FDF9CF]">
                  {current.dims}
                </span>

                <h2
                  style={{
                    fontSize: current.fontSizeCss,
                    fontWeight: current.fontWeightNum,
                    letterSpacing: current.letterSpacingCss,
                    lineHeight: current.lineHeightCss,
                  }}
                  className="font-display text-[#121212] transition-all duration-300"
                >
                  A website is made up of a thousand small decisions. I make each one{' '}
                  <span className="relative inline-block">
                    <span
                      className={`relative z-10 rounded-xs px-1.5 transition-colors duration-300 ${
                        stepIndex >= 4
                          ? 'bg-[#121212] text-[#FDF9CF]'
                          : 'bg-transparent text-[#121212]'
                      }`}
                    >
                      manually
                    </span>
                    {/* Hand-drawn SVG Underline */}
                    <svg
                      viewBox="0 0 300 24"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -bottom-3 left-0 h-3.5 w-full text-[#121212]"
                    >
                      <path
                        d="M4 16 C 65 6, 150 22, 296 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray="310"
                        strokeDashoffset={310 - (310 * current.underlinePct) / 100}
                        style={{ transition: 'stroke-dashoffset 0.35s ease-out' }}
                      />
                    </svg>
                  </span>{' '}
                  .
                </h2>
              </div>

              {/* Floating Multiplayer Figma Cursor ("Shravan") */}
              <div
                style={{
                  left: `${current.cursorA.x}%`,
                  top: `${current.cursorA.y}%`,
                  transition: 'left 0.45s ease-out, top 0.45s ease-out',
                }}
                className="pointer-events-none absolute z-20 hidden items-start gap-0.5 sm:flex"
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 1.5L13.5 7.5L8.2 9.1L6.2 14.2L2 1.5Z"
                    fill="#121212"
                    stroke="#FDF9CF"
                    strokeWidth="1.2"
                  />
                </svg>
                <span className="mt-3 rounded-full bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FDF9CF] shadow-md">
                  Shravan
                </span>
              </div>
            </div>
          </div>

          {/* Right: Inspector Panel */}
          <aside className="relative flex flex-col justify-between rounded-[4px] border border-white/12 bg-[#161618] p-5 font-mono text-xs lg:col-span-3">
            {/* Floating Cursor ("UI/UX") over Inspector */}
            <div
              style={{
                left: `${current.cursorB.x}%`,
                top: `${current.cursorB.y}%`,
                transition: 'left 0.45s ease-out, top 0.45s ease-out',
              }}
              className="pointer-events-none absolute z-20 hidden items-start gap-0.5 sm:flex"
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 1.5L13.5 7.5L8.2 9.1L6.2 14.2L2 1.5Z"
                  fill="#FDF9CF"
                  stroke="#0b0b0c"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="mt-3 rounded-full bg-[#FDF9CF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0b0b0c] shadow-md">
                UI/UX
              </span>
            </div>

            <div>
              <p className="border-b border-white/10 pb-3 text-[#f3f0e7]">
                <span className="mr-2 text-[#8d897e]">T</span> Manifest
              </p>

              <p className="mt-4 text-[10px] tracking-[0.1em] text-[#6f6d6a] uppercase">
                typography
              </p>
              <div className="mt-2.5 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Writing</span>
                  <b className="text-[#f3f0e7]">Bricolage</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Size</span>
                  <b className="text-[#f3f0e7]">{current.size}</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Weight</span>
                  <b className="text-[#f3f0e7]">{current.weight}</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Running distance</span>
                  <b className="text-[#f3f0e7]">{current.spacing}</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Lines</span>
                  <b className="text-[#f3f0e7]">{current.leading}</b>
                </div>
              </div>

              <p className="mt-6 text-[10px] tracking-[0.1em] text-[#6f6d6a] uppercase">Color</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#8d897e]">
                  <span
                    style={{ backgroundColor: current.colorHex }}
                    className="inline-block h-3.5 w-3.5 rounded-xs border border-white/25"
                  />
                  accent
                </span>
                <b className="text-[#f3f0e7]">{current.colorHex}</b>
              </div>

              <p className="mt-6 text-[10px] tracking-[0.1em] text-[#6f6d6a] uppercase">Details</p>
              {/* Underlining Progress Bar matching screenshot */}
              <div className="relative mt-2 overflow-hidden rounded-sm border border-[#FDF9CF]/30 bg-[#0b0b0c] px-3 py-2">
                <div
                  style={{ width: `${current.underlinePct}%` }}
                  className="absolute inset-y-0 left-0 bg-[#FDF9CF]/20 transition-all duration-300"
                />
                <div className="relative z-10 flex items-center justify-between text-[11px]">
                  <span className="text-[#d6d3cd]">Underlining</span>
                  <b className="text-[#FDF9CF]">{current.underlinePct}%</b>
                </div>
              </div>
            </div>

            {/* Interactive Decision Step Buttons */}
            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {DECISIONS.map((d, i) => (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setStepIndex(i)}
                  className={`rounded px-2 py-1 text-[10px] transition-colors ${
                    stepIndex === i
                      ? 'bg-[#FDF9CF] font-semibold text-[#0b0b0c]'
                      : 'bg-white/5 text-[#8d897e] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {d.num}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
