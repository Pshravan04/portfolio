import React from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'motion/react';

interface CharacterFallback2DProps {
  onSelect: () => void;
  reactionCount: number;
}

export const CharacterFallback2D: React.FC<CharacterFallback2DProps> = ({
  onSelect,
  reactionCount,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 18 });

  const headX = useTransform(springX, [-1, 1], [-12, 12]);
  const headY = useTransform(springY, [-1, 1], [-8, 8]);
  const eyeX = useTransform(springX, [-1, 1], [-6, 6]);
  const eyeY = useTransform(springY, [-1, 1], [-4, 4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onSelect}
      className="relative flex h-full w-full cursor-pointer items-center justify-center select-none"
      role="button"
      tabIndex={0}
      aria-label="Interactive developer figurine"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <motion.div
        key={reactionCount}
        initial={{ scale: 0.96 }}
        animate={{ scale: 1, y: [0, -6, 0] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, scale: { type: 'spring', stiffness: 260, damping: 16 } }}
        className="relative flex flex-col items-center"
      >
        {/* Head */}
        <motion.div
          style={{ x: headX, y: headY }}
          className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-[2.4rem] border border-white/10 bg-gradient-to-b from-[#ebe3d5] to-[#d5cbb9] shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          {/* Beanie */}
          <div className="absolute -top-3 h-12 w-32 rounded-t-[2.2rem] border-b-4 border-[#27272e] bg-[#18181d]" />
          {/* Headphone cups */}
          <div className="absolute -left-3 top-12 h-11 w-4 rounded-full border border-[#e8e0c8]/40 bg-[#1a1a20]" />
          <div className="absolute -right-3 top-12 h-11 w-4 rounded-full border border-[#e8e0c8]/40 bg-[#1a1a20]" />

          {/* Glasses + Eyes */}
          <motion.div style={{ x: eyeX, y: eyeY }} className="mt-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#2a2a32] bg-white/10">
              <div className="h-3 w-3 rounded-full bg-[#111114]" />
            </div>
            <div className="h-0.5 w-2 bg-[#2a2a32]" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#2a2a32] bg-white/10">
              <div className="h-3 w-3 rounded-full bg-[#111114]" />
            </div>
          </motion.div>
        </motion.div>

        {/* Hoodie Torso */}
        <div className="-mt-3 flex h-36 w-36 flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1b1b20] to-[#111114] shadow-2xl">
          {/* Shravan double-slash emblem */}
          <div className="flex flex-col gap-1.5 -rotate-12">
            <div className="h-2.5 w-8 rounded-xs bg-[#e8e0c8]" />
            <div className="h-2.5 w-8 -translate-x-1 rounded-xs bg-[#e8e0c8]" />
          </div>
        </div>

        {/* Pedestal shadow */}
        <div className="mt-4 h-3 w-44 rounded-full border border-[#e8e0c8]/25 bg-[#121215] shadow-[0_0_30px_rgba(232,224,200,0.08)]" />
      </motion.div>
    </div>
  );
};
