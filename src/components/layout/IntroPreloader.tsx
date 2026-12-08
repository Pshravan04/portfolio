import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export const IntroPreloader: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) return;
    const seen = sessionStorage.getItem('sp-built');
    const delay = seen ? 180 : 380;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('sp-built', '1');
      setVisible(false);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', filter: 'blur(4px)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212] text-[#f3f0e7]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-display text-4xl font-extrabold tracking-[-0.05em] sm:text-6xl">
              Shravan Web<span className="text-[#FDF9CF]">.</span>
            </span>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#8d897e] uppercase">
              MERN Stack · UI/UX · Mumbai
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
