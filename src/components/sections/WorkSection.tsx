import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';
import { ApertureBlurTransition } from '@/components/motion/ApertureBlurTransition';

gsap.registerPlugin(ScrollTrigger);

interface CombinedWorkItem {
  id: string;
  title: string;
  category: string;
  description: string;
  problemSolved?: string;
  tags: string[];
  year: string;
  url?: string;
  image: string;
}

const ALL_WORK: CombinedWorkItem[] = [
  ...PORTFOLIO_DATA.liveProjects.map((p, idx) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    description: p.description,
    problemSolved: p.problemSolved,
    tags: p.tags,
    year: p.year || (idx === 0 ? '2025' : '2026'),
    url: p.url,
    image: p.image,
  })),
  ...PORTFOLIO_DATA.resumeProjects
    .filter((p) => p.id !== 'mayur99')
    .map((p, idx) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      description: p.description,
      problemSolved: p.problemSolved,
      tags: p.stack,
      year: idx < 2 ? '2026' : '2025',
      image: [
        '/assets/about-studio.webp',
        '/assets/project-psmcodes.webp',
        '/assets/project-realestate.webp',
        '/assets/project-rtc.webp',
      ][idx % 4],
    })),
];

interface WorkSectionProps {
  onOpenModal?: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGGElement>(null);

  // Fixed viewport coordinates for .work__preview (exact sbwebdesign.ch behavior)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const previewY = useSpring(rawY, { stiffness: 220, damping: 24 });

  const [hoveredItem, setHoveredItem] = useState<CombinedWorkItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<CombinedWorkItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? ALL_WORK : ALL_WORK.slice(0, 5);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (svgRef.current && sectionRef.current) {
        const paths = svgRef.current.querySelectorAll('path');
        paths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'top 15%',
              scrub: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Preload project preview images on mount so first hover is instant
  useEffect(() => {
    const urls = Array.from(new Set(ALL_WORK.map((item) => item.image)));
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Only clear hover if the list itself scrolls out from under the cursor
  const listRef = useRef<HTMLOListElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!listRef.current || !lastPointerRef.current) return;
      const rect = listRef.current.getBoundingClientRect();
      const { y } = lastPointerRef.current;
      if (y < rect.top || y > rect.bottom) {
        setHoveredItem(null);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updatePreviewCoords = (clientX: number, clientY: number) => {
    lastPointerRef.current = { x: clientX, y: clientY };
    const w = Math.min(Math.max(window.innerWidth * 0.4, 360), 640);
    const h = w * 0.5;
    const x = Math.min(clientX + 28, window.innerWidth - w - 20);
    const y = Math.max(24, Math.min(clientY - h * 0.5, window.innerHeight - h - 24));
    rawX.set(x);
    rawY.set(y);
  };

  const handleListMouseMove = (e: React.MouseEvent<HTMLOListElement>) => {
    updatePreviewCoords(e.clientX, e.clientY);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[rgba(18,18,18,0.14)] bg-[#f3f0e7] px-[var(--gutter)] pt-[120px] pb-[140px] text-[#121212]"
    >
      {/* .work__mark — Positioned at top:40px, left:34%, z-index:0, rotated -9deg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[70px] left-[20%] z-0 aspect-[1000/400] w-[110vw] text-[#d8c84a] md:top-[40px] md:left-[34%] md:w-[min(66vw,980px)]"
      >
        <svg viewBox="0 0 1000 400" fill="none" className="h-full w-full -rotate-9 overflow-visible">
          <g
            ref={svgRef}
            stroke="currentColor"
            strokeWidth="34"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M70 290C120 285 190 210 205 140C215 90 200 55 180 62C158 70 160 130 170 200C178 255 185 290 200 295C225 302 250 260 262 220C268 205 272 196 276 196C280 230 282 270 292 292C305 305 330 270 345 225C350 210 360 260 392 294C405 270 425 225 440 200C448 188 455 205 445 215C470 230 500 240 520 230C560 215 575 190 555 185C525 180 505 230 515 265C525 300 570 300 600 275" />
            <path d="M276 128L278 132" />
            <path d="M672 80C670 140 664 190 660 232" />
            <path d="M656 292L657 294" />
          </g>
        </svg>
      </div>

      {/* .work__preview — visible ONLY while hovering a row inside <ol> */}
      <motion.div
        style={{
          x: previewX,
          y: previewY,
          visibility: hoveredItem ? 'visible' : 'hidden',
        }}
        animate={{
          opacity: hoveredItem ? 1 : 0,
          scale: hoveredItem ? 1 : 0.92,
          rotate: hoveredItem ? -3.5 : 0,
        }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[2/1] w-[clamp(min(360px,80vw),40vw,640px)] overflow-hidden rounded-[14px] bg-[#1a1a1a] shadow-[0_40px_90px_rgba(0,0,0,0.3)] md:block"
      >
        <ApertureBlurTransition
          transitionKey={hoveredItem?.id ?? 'none'}
          duration={380}
          className="h-full w-full"
        >
          {hoveredItem && (
            <div className="relative h-full w-full">
              <img
                src={hoveredItem.image}
                alt=""
                className="block h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/55 to-transparent px-4 pt-8 pb-3">
                <span className="font-mono text-[10px] tracking-wider text-[#FDF9CF] uppercase">
                  {hoveredItem.category}
                </span>
              </div>
            </div>
          )}
        </ApertureBlurTransition>
      </motion.div>

      {/* .work__head & .work__list (z-index: 1 above .work__mark) */}
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <header>
          <p className="eyebrow">What I Built</p>
          <h2 className="mt-2 mb-12 font-display text-[clamp(56px,10vw,180px)] leading-[0.85] font-extrabold tracking-[-0.06em] text-[#121212]">
            References.
          </h2>
        </header>

        {/* Exact 3-column grid rows with padding-left: 1rem hover slide */}
        <ol
          ref={listRef}
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => {
            lastPointerRef.current = null;
            setHoveredItem(null);
          }}
          className="m-0 list-none p-0"
        >
          {visibleItems.map((item) => {
            const isHovered = hoveredItem?.id === item.id;
            return (
              <li
                key={item.id}
                onMouseEnter={(e) => {
                  updatePreviewCoords(e.clientX, e.clientY);
                  setHoveredItem(item);
                  soundEngine.playTick(440, 0.03, 0.015);
                }}
                onMouseMove={(e) => {
                  if (hoveredItem?.id !== item.id) {
                    updatePreviewCoords(e.clientX, e.clientY);
                    setHoveredItem(item);
                  }
                }}
                className="border-t border-[rgba(18,18,18,0.14)] last:border-b"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(540, 0.04, 0.025);
                    setSelectedItem(item);
                  }}
                  style={{
                    paddingLeft: isHovered ? '1rem' : '0rem',
                    transition: 'padding 0.4s cubic-bezier(0.7, 0, 0.2, 1), color 0.3s',
                  }}
                  className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 py-[1.4rem] text-left md:grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_4rem] md:gap-6"
                >
                  <span
                    className={`inline-flex items-center gap-2 font-display text-[clamp(22px,3vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] transition-colors duration-200 ${
                      isHovered ? 'text-[#7c6f16]' : 'text-[#121212]'
                    }`}
                  >
                    <span>{item.title}</span>
                    {item.url && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-45 sm:h-5 sm:w-5" />
                    )}
                  </span>

                  <span className="flex flex-wrap gap-[6px] md:justify-end">
                    {item.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[99px] border border-[rgba(18,18,18,0.14)] px-[9px] py-[3px] font-mono text-[10px] text-[#55524b] transition-colors group-hover:text-[#121212] sm:text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>

                  <span className="col-start-2 row-start-1 text-right font-mono text-xs text-[#55524b] md:col-start-auto md:row-start-auto">
                    {item.year}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* .work__all pill */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playTick(520, 0.04, 0.025);
            setShowAll((s) => !s);
          }}
          className="relative z-10 mt-8 inline-block rounded-[99px] bg-[#121212] px-5 py-3 font-mono text-xs text-[#FDF9CF] transition-colors duration-300 hover:bg-[#2b2924]"
        >
          {showAll ? 'Show less ↑' : `View all ${ALL_WORK.length} projects →`}
        </button>
      </div>

      {/* .work__ribbon */}
      <svg
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-20 w-full translate-y-1 sm:h-28"
      >
        <path
          d="M-100 132C250 112 520 162 820 142C1100 122 1250 62 1540 40"
          stroke="#121212"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      {/* Project Detail Modal for Resume Projects */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-sm border border-[#121212]/20 bg-[#f3f0e7] p-6 text-[#121212] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] text-[#55524b] uppercase">
                    {selectedItem.category} · {selectedItem.year}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#121212]/20 hover:bg-[#121212] hover:text-[#FDF9CF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase">
                    What It Does
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#121212]">
                    {selectedItem.description}
                  </p>
                </div>

                {selectedItem.problemSolved && (
                  <div className="rounded-sm border border-[#121212]/12 bg-[#e8e3d6]/60 p-3.5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase">
                      Problem Solved
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#121212]">
                      {selectedItem.problemSolved}
                    </p>
                  </div>
                )}

                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase">
                    Tech Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedItem.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#121212]/15 bg-[#e8e3d6] px-3 py-1 font-mono text-[11px] text-[#121212]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {selectedItem.url && (
                  <a
                    href={selectedItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#121212] px-5 py-2.5 font-mono text-xs text-[#FDF9CF] transition-transform hover:scale-105"
                  >
                    <span>
                      {selectedItem.url.includes('github.com') ? 'View GitHub Repo' : 'Visit Live Site'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {onOpenModal && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItem(null);
                      onOpenModal();
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#121212]/25 px-5 py-2.5 font-mono text-xs text-[#121212] transition-colors hover:bg-[#121212] hover:text-[#FDF9CF]"
                  >
                    <span>Start Similar Project →</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
