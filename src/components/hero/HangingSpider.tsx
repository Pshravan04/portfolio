import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { soundEngine } from '@/utils/sound';

export const HangingSpider: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [bounced, setBounced] = useState(0);
  const [hovered, setHovered] = useState(false);

  const dropLength = bounced % 2 === 1 ? 148 : hovered ? 82 : 112;

  return (
    <div
      className="pointer-events-none absolute top-0 right-[14%] z-20 sm:right-[24%] md:right-[30%]"
      aria-hidden="true"
    >
      {/* Delicate Corner Spider Web anchored at top */}
      <svg
        width="130"
        height="74"
        viewBox="0 0 130 74"
        fill="none"
        className="-translate-x-1/2 text-[#121212]"
      >
        {/* Radial anchor spokes */}
        <path
          d="M65 0 L10 56 M65 0 L34 66 M65 0 L65 72 M65 0 L96 66 M65 0 L120 56"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Concentric silk arcs */}
        <path
          d="M46 19 Q65 27 84 19 M32 34 Q65 46 98 34 M18 49 Q65 64 112 49"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Swaying Silk Thread + Black Spider */}
      <motion.div
        initial={prefersReduced ? false : { y: -140, opacity: 0 }}
        animate={
          prefersReduced
            ? { opacity: 1 }
            : {
                y: 0,
                opacity: 1,
                rotate: hovered ? [-3, 3, -2, 0] : [-1.8, 1.8, -1.8],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.2 }
            : {
                y: { duration: 0.9, delay: 0.78, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.5, delay: 0.78 },
                rotate: {
                  duration: hovered ? 0.6 : 4.6,
                  repeat: hovered ? 0 : Infinity,
                  ease: 'easeInOut',
                },
              }
        }
        style={{ transformOrigin: 'top center' }}
        className="-mt-[68px] flex -translate-x-1/2 flex-col items-center"
      >
        {/* Dynamic Silk Thread */}
        <motion.div
          animate={{ height: dropLength }}
          transition={{ type: 'spring', stiffness: 220, damping: 14 }}
          className="w-[1.25px] bg-[#121212]/45"
        />

        {/* Interactive Black Spider */}
        <motion.button
          type="button"
          tabIndex={-1}
          onMouseEnter={() => {
            setHovered(true);
            soundEngine.playTick(680, 0.03, 0.015);
          }}
          onMouseLeave={() => setHovered(false)}
          onClick={() => {
            setBounced((b) => b + 1);
            soundEngine.playTick(520, 0.05, 0.03);
          }}
          whileTap={{ scale: 0.88 }}
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { scale: 1.08, y: -3 }
                : { scale: 1, y: 0 }
          }
          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          className="pointer-events-auto -mt-1 cursor-pointer p-1 focus:outline-none"
          title="Click the spider"
        >
          <svg
            width="44"
            height="48"
            viewBox="0 0 44 48"
            fill="none"
            className="drop-shadow-[0_4px_6px_rgba(18,18,18,0.18)]"
          >
            {/* 8 Articulated Legs */}
            <g stroke="#121212" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              {/* Left 4 legs */}
              <path d="M18 22 L10 13 L5 19" />
              <path d="M17 25 L6 22 L2 30" />
              <path d="M17 28 L7 31 L4 40" />
              <path d="M19 31 L11 38 L10 45" />
              {/* Right 4 legs */}
              <path d="M26 22 L34 13 L39 19" />
              <path d="M27 25 L38 22 L42 30" />
              <path d="M27 28 L37 31 L40 40" />
              <path d="M25 31 L33 38 L34 45" />
            </g>

            {/* Abdomen (top when hanging upside-down) */}
            <ellipse cx="22" cy="18" rx="6.8" ry="8.2" fill="#121212" />
            {/* Subtle sheen on abdomen */}
            <ellipse cx="20" cy="16" rx="1.6" ry="3.2" fill="#FDF9CF" fillOpacity="0.16" />

            {/* Cephalothorax / Head (bottom when hanging) */}
            <circle cx="22" cy="29" r="4.8" fill="#121212" />

            {/* Tiny Cream Eyes */}
            <circle cx="20.2" cy="31.2" r="1" fill="#FDF9CF" />
            <circle cx="23.8" cy="31.2" r="1" fill="#FDF9CF" />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
};
