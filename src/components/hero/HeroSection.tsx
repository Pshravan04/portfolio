import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { soundEngine } from '@/utils/sound';
import { HangingSpider } from './HangingSpider';

const LazyWaveGridBackground = lazy(() =>
  import('./WaveGridBackground').then((m) => ({ default: m.WaveGridBackground }))
);

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (href: string) => void;
  onOpenModal: () => void;
}

const WORDMARK_LETTERS = 'Shravan Web'.split('');
const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenModal }) => {
  const heroRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [frameHovered, setFrameHovered] = useState(false);
  const [rippleTick, setRippleTick] = useState(0);
  const [waveReady, setWaveReady] = useState(false);

  // Defer heavy WebGL WaveGrid until after initial paint & skip on narrow mobile / Save-Data
  useEffect(() => {
    if (prefersReduced) return;
    const isSmall = window.innerWidth < 640;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (isSmall || conn?.saveData) return;

    const timer = window.setTimeout(() => setWaveReady(true), 320);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  // Smooth spring-driven cursor parallax for multiplayer cursors
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, { stiffness: 120, damping: 18 });
  const cursorY = useSpring(rawY, { stiffness: 120, damping: 18 });
  const invCursorX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const invCursorY = useSpring(rawY, { stiffness: 90, damping: 20 });

  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (frameRef.current && heroRef.current) {
        gsap.to(frameRef.current, {
          y: -45,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    rawX.set(nx * 24);
    rawY.set(ny * 18);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#f3f0e7] px-[var(--gutter)] pt-22 pb-8 text-[#121212]"
    >
      {/* Interactive 3D Wave Grid Background (deferred after first paint, desktop/tablet) */}
      {!prefersReduced && waveReady && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-45">
          <Suspense fallback={null}>
            <LazyWaveGridBackground
              gridSize={36}
              colorBase="#f3f0e7"
              colorHigh="#d8c84a"
              waveAmplitude={0.38}
              vignette={false}
            />
          </Suspense>
          <div className="absolute inset-0 bg-[#f3f0e7]/35" />
        </div>
      )}

      {/* Hanging Black Spider & Web from Top */}
      <HangingSpider />

      {/* Stage 1: Top Meta Row — Blur-to-Focus Reveal */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: -10, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.65, delay: 0.45, ease: EASE_EDITORIAL }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 pt-2 font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase sm:text-[11px]"
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#121212]" />
          MERN STACK DEVELOPER &amp; UI/UX DESIGNER
        </span>
        <span>MUMBAI &amp; VIRAR, INDIA · AVAILABLE</span>
      </motion.div>

      {/* Stage 4: Floating Top-Right Multiplayer Cursor */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.85, filter: 'blur(6px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, delay: 0.95, ease: EASE_EDITORIAL }}
        style={{ x: cursorX, y: cursorY }}
        className="pointer-events-none absolute top-[20%] right-[8%] z-20 hidden items-start gap-0.5 sm:flex"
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
        <span className="mt-3 rounded-full bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FDF9CF] shadow-sm">
          MERN
        </span>
      </motion.div>

      {/* Stage 2 & 3: Centerpiece Figma-Framed Wordmark with Blur-to-Focus Letter Reveal */}
      <div ref={frameRef} className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.52, ease: EASE_EDITORIAL }}
          onMouseEnter={() => setFrameHovered(true)}
          onMouseLeave={() => {
            setFrameHovered(false);
            setHoveredIdx(null);
          }}
          className={`relative border px-3 py-4 transition-colors duration-300 sm:px-6 sm:py-5 ${
            frameHovered ? 'border-[#121212] bg-[#e8e3d6]/30' : 'border-[#121212]/40'
          }`}
        >
          {/* 4 Interactive Corner Handles */}
          {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map(
            (pos, i) => (
              <motion.span
                key={i}
                initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: frameHovered ? 1.25 : 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.05, ease: EASE_EDITORIAL }}
                className={`absolute ${pos} h-3 w-3 border border-[#121212] bg-[#FDF9CF]`}
              />
            )
          )}

          {/* Bottom-Center Dimension Pill */}
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 6, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: 0.92, ease: EASE_EDITORIAL }}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-xs bg-[#121212] px-3 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#FDF9CF] transition-transform duration-200"
          >
            {hoveredIdx !== null
              ? `GLYPH · "${WORDMARK_LETTERS[hoveredIdx]}" · 0${hoveredIdx + 1}`
              : frameHovered
                ? 'INTERACTIVE · CLICK ANY LETTER'
                : 'DEV · 340 px'}
          </motion.span>

          {/* Interactive Letter-by-Letter Wordmark */}
          <h1
            aria-label="Shravan Web"
            className="flex w-full items-center justify-center font-display text-[clamp(2.35rem,12.2vw,13.5rem)] leading-[0.86] font-extrabold tracking-[-0.055em] whitespace-nowrap select-none"
          >
            {WORDMARK_LETTERS.map((char, idx) => {
              if (char === ' ') {
                return <span key={`space-${idx}`} className="inline-block w-[0.22em]" />;
              }
              const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
              const isDirect = dist === 0;
              const isNeighbor = dist === 1;
              const isNear = dist === 2;

              const liftY = isDirect ? -24 : isNeighbor ? -10 : isNear ? -3 : 0;
              const tilt = isDirect
                ? idx % 2 === 0
                  ? -9
                  : 9
                : isNeighbor
                  ? idx < (hoveredIdx ?? 0)
                    ? -4
                    : 4
                  : 0;
              const scale = isDirect ? 1.13 : isNeighbor ? 1.04 : 1;

              return (
                <motion.span
                  key={`${char}-${idx}-${rippleTick}`}
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    soundEngine.playTick(400 + idx * 32, 0.035, 0.02);
                  }}
                  onClick={() => {
                    soundEngine.playTick(660, 0.055, 0.035);
                    setRippleTick((t) => t + 1);
                  }}
                  initial={
                    prefersReduced
                      ? false
                      : { y: 40, opacity: 0, filter: 'blur(14px)', scale: 0.9 }
                  }
                  animate={{
                    y: liftY,
                    rotate: tilt,
                    scale,
                    opacity: 1,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    y: { type: 'spring', stiffness: 360, damping: 18 },
                    rotate: { type: 'spring', stiffness: 360, damping: 18 },
                    scale: { type: 'spring', stiffness: 360, damping: 18 },
                    opacity: {
                      duration: 0.6,
                      delay: rippleTick > 0 ? 0 : 0.62 + idx * 0.045,
                      ease: EASE_EDITORIAL,
                    },
                    filter: {
                      duration: 0.65,
                      delay: rippleTick > 0 ? 0 : 0.62 + idx * 0.045,
                      ease: EASE_EDITORIAL,
                    },
                  }}
                  className="relative inline-block cursor-pointer px-[0.008em]"
                >
                  {/* Deep Second Echo Layer */}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: isDirect
                        ? 'translate(16px, 16px)'
                        : isNeighbor
                          ? 'translate(8px, 8px)'
                          : 'translate(0px, 0px)',
                      opacity: isDirect ? 0.9 : isNeighbor ? 0.45 : 0,
                      transition: 'transform 0.22s ease, opacity 0.22s ease',
                    }}
                    className="pointer-events-none absolute inset-0 text-[#d8c84a]"
                  >
                    {char}
                  </span>

                  {/* Primary Logo-Color Offset Shadow */}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: isDirect
                        ? 'translate(8px, 8px)'
                        : isNeighbor
                          ? 'translate(4px, 4px)'
                          : 'translate(0px, 0px)',
                      opacity: isDirect || isNeighbor ? 1 : 0,
                      transition: 'transform 0.2s ease, opacity 0.2s ease',
                    }}
                    className="pointer-events-none absolute inset-0 text-[#FDF9CF]"
                  >
                    {char}
                  </span>

                  {/* Foreground Letter */}
                  <span
                    className={`relative z-10 transition-colors duration-150 ${
                      isDirect
                        ? 'text-[#121212] drop-shadow-[0_2px_0_rgba(18,18,18,0.2)]'
                        : 'text-[#121212]'
                    }`}
                  >
                    {char}
                  </span>
                </motion.span>
              );
            })}
          </h1>
        </motion.div>
      </div>

      {/* Stage 5: Bottom Row — Staggered Blur-to-Focus Tagline & Magnetic Scroll Pill */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 pt-6 sm:gap-6">
        <div className="group relative">
          {/* Floating Bottom-Left Multiplayer Cursor ("Shravan") */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 1.0, ease: EASE_EDITORIAL }}
            style={{ x: invCursorX, y: invCursorY }}
            className="pointer-events-none -top-8 left-14 hidden items-start gap-0.5 sm:absolute sm:flex"
            aria-hidden="true"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 1.5L13.5 7.5L8.2 9.1L6.2 14.2L2 1.5Z"
                fill="#FDF9CF"
                stroke="#121212"
                strokeWidth="1.2"
              />
            </svg>
            <span className="mt-2.5 rounded-full border border-[#121212]/20 bg-[#FDF9CF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#121212] shadow-xs">
              Shravan
            </span>
          </motion.div>

          <p className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#121212]">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 1.02, ease: EASE_EDITORIAL }}
              className="block"
            >
              Websites &amp; Apps
            </motion.span>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 1.14, ease: EASE_EDITORIAL }}
              className="relative inline-block"
            >
              built to remember.
              <svg
                viewBox="0 0 320 22"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-3 w-full text-[#121212] transition-transform duration-300 group-hover:scale-x-105"
              >
                <motion.path
                  d="M4 15 C 80 4, 190 20, 316 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, delay: 1.3, ease: EASE_EDITORIAL }}
                />
              </svg>
            </motion.span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            initial={prefersReduced ? false : { opacity: 0, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.65, delay: 1.24, ease: EASE_EDITORIAL }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              soundEngine.playTick(540, 0.045, 0.025);
              onOpenModal();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#121212] px-5 py-2 font-mono text-xs font-medium tracking-[0.06em] text-[#FDF9CF] transition-colors hover:bg-[#2b2924]"
          >
            <span>Start a Project</span>
            <span>→</span>
          </motion.button>

          <motion.a
            href="#decide"
            initial={prefersReduced ? false : { opacity: 0, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.65, delay: 1.28, ease: EASE_EDITORIAL }}
            whileHover={{ scale: 1.06, y: 2 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playTick(480, 0.04, 0.02);
              onNavigate('#decide');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#121212]/20 bg-[#f3f0e7] px-4 py-2 font-mono text-xs font-medium tracking-[0.06em] text-[#121212] transition-colors hover:border-[#121212] hover:bg-[#121212] hover:text-[#FDF9CF]"
          >
            <span>Scroll</span>
            <span className="animate-bounce">↓</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
