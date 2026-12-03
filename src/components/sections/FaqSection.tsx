import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

interface FaqSectionProps {
  onNavigate: (href: string) => void;
}

const FAQ_ITEMS = [
  {
    q: 'WHAT IS YOUR CURRENT ROLE & EXPERIENCE?',
    a: 'I am currently working as a Full Stack Web Developer & UI/UX Designer at The Growth Monks (Jan 2026 – Present). Previously, I worked as a Front-End Web Developer, UI/UX & WordPress Developer at Beyond The Click (Jan 2025 – Jan 2026) and Design Blast (Dec 2023 – Dec 2024).',
  },
  {
    q: 'WHAT TECH STACK DO YOU SPECIALIZE IN?',
    a: 'My core full-stack specialty is the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js with Tailwind CSS & GSAP. I also build production websites in WordPress (Elementor), Shopify (Liquid), PHP/MySQL, Supabase, Firebase, and Framer.',
  },
  {
    q: 'WHAT IS YOUR EDUCATION & CERTIFICATION BACKGROUND?',
    a: 'I am pursuing a Bachelor of Computer Application (BCA) and completed my Front-End Web Development certification at Thakur Polytechnic Advantech, scoring 95% in the final examination.',
  },
  {
    q: 'HOW DO YOU USE AI IN YOUR DEVELOPMENT WORKFLOW?',
    a: 'I integrate AI prompting and AI coding agents into my engineering workflow to accelerate scaffolding, test edge cases, optimize database queries, and ship cleaner, performance-tuned code faster.',
  },
  {
    q: 'DO YOU HANDLE DEPLOYMENT & TECHNICAL SEO?',
    a: 'Yes—I handle end-to-end delivery from Figma UI/UX to deployment on Vercel, Netlify, Render, Hostinger, or GoDaddy, complete with semantic markup, Core Web Vitals optimization, and technical SEO.',
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="faq" className="relative border-t border-white/12 py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Title & CTA (matching QUESTIONS ANSWERED) */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.94] tracking-tight text-[#f5f3ef] uppercase">
            EXPERIENCE &amp;
            <br />
            QUESTIONS
          </h2>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#9c9a97] sm:text-sm">
            From {PORTFOLIO_DATA.experience[2].company} and {PORTFOLIO_DATA.experience[1].company} to{' '}
            {PORTFOLIO_DATA.experience[0].company}—here is how I build and ship.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTick(540, 0.04, 0.025);
              onNavigate('#contact');
            }}
            className="mt-6 rounded-full bg-[#f3c6d3] px-6 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0a0a0b] uppercase transition-transform hover:scale-105"
          >
            ASK A QUESTION
          </button>
        </div>

        {/* Right Accordion */}
        <div className="divide-y divide-white/12 border-t border-b border-white/12 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => {
                    setOpenIdx(isOpen ? -1 : idx);
                    soundEngine.playTick(480, 0.03, 0.02);
                  }}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base tracking-wide text-[#f5f3ef] uppercase sm:text-lg">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-[#9c9a97]">
                    {isOpen ? <Minus className="h-4 w-4 text-[#f3c6d3]" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-8 text-xs leading-relaxed text-[#9c9a97] sm:text-sm">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
