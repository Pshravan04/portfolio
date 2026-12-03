import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

export const SkillsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_DATA.skillCategories[0].id);

  return (
    <section
      id="skills"
      className="relative border-t border-[#f2efe9]/[0.08] bg-[#0e0e10] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#f2efe9]/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#e8e0c8] uppercase">
              02 / SKILLS &amp; EXPERTISE
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-[#f2efe9] uppercase">
              Digital Craft &amp; Stack
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#a19e98]">
            I craft wonderful digital experiences for brands—combining interface clarity, clean code, and search performance.
          </p>
        </div>

        {/* Interactive Capability Matrix */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const isActive = activeId === cat.id;
            return (
              <motion.div
                key={cat.id}
                onMouseEnter={() => {
                  setActiveId(cat.id);
                  soundEngine.playTick(440, 0.03, 0.015);
                }}
                onClick={() => setActiveId(cat.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className={`group relative cursor-pointer rounded-sm border p-6 transition-colors duration-300 sm:p-7 ${
                  isActive
                    ? 'border-[#e8e0c8]/40 bg-[#141418]'
                    : 'border-[#f2efe9]/[0.08] bg-[#111114]/60 hover:border-[#f2efe9]/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#e8e0c8]">
                    {cat.index}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? 'bg-[#e8e0c8]' : 'bg-[#f2efe9]/15'
                    }`}
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#f2efe9]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a19e98]">{cat.summary}</p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#f2efe9]/[0.07] pt-5">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#f2efe9]/10 bg-[#0b0b0c]/80 px-3 py-1 font-mono text-[11px] text-[#f2efe9]/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
