import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { CharacterFallback2D } from './CharacterFallback2D';
import { soundEngine } from '@/utils/sound';

const LazyCharacterScene = lazy(() =>
  import('./CharacterScene').then((mod) => ({ default: mod.CharacterScene }))
);

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const REACTION_NOTES = ['Crafted in Mumbai', '60fps obsessed', 'Open for ideas', 'Let’s build'];

export const HeroCharacterStage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const [webglReady] = useState(() => supportsWebGL());
  const canRender3D = !prefersReducedMotion && webglReady;
  const [isHovered, setIsHovered] = useState(false);
  const [reactionCount, setReactionCount] = useState(0);
  const [showReactionToast, setShowReactionToast] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSelect = () => {
    setReactionCount((c) => c + 1);
    setShowReactionToast(true);
    soundEngine.playTick(640, 0.06, 0.04);
    window.setTimeout(() => setShowReactionToast(false), 1800);
  };

  const fallbackElement = (
    <CharacterFallback2D onSelect={handleSelect} reactionCount={reactionCount} />
  );

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex h-[360px] w-full items-center justify-center sm:h-[440px] lg:h-[580px]"
    >
      {/* Subtle studio halo behind figurine */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 m-auto h-[72%] w-[72%] rounded-full transition-all duration-700 ${
          isHovered
            ? 'bg-[radial-gradient(circle,rgba(232,224,200,0.14)_0%,rgba(232,224,200,0.03)_45%,transparent_72%)] scale-105'
            : 'bg-[radial-gradient(circle,rgba(232,224,200,0.09)_0%,rgba(232,224,200,0.02)_45%,transparent_70%)] scale-100'
        }`}
      />

      {/* Subtle architectural reticle ring */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-[280px] w-[280px] rounded-full border transition-all duration-500 sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px] ${
          isHovered ? 'border-[#e8e0c8]/20 scale-[1.03]' : 'border-[#f2efe9]/[0.06] scale-100'
        }`}
      />

      {/* Click reaction floating pill */}
      <AnimatePresence>
        {showReactionToast && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute top-4 z-20 rounded-full border border-[#e8e0c8]/25 bg-[#121215]/90 px-3.5 py-1 font-mono text-[11px] tracking-wider text-[#e8e0c8] uppercase backdrop-blur-sm"
          >
            {REACTION_NOTES[(reactionCount - 1) % REACTION_NOTES.length]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Scene or Graceful 2D Fallback */}
      <div className="relative z-10 h-full w-full cursor-pointer">
        {canRender3D ? (
          <SceneErrorBoundary fallback={fallbackElement}>
            <Suspense fallback={fallbackElement}>
              <LazyCharacterScene
                pointerRef={pointerRef}
                isHovered={isHovered}
                reactionCount={reactionCount}
                onSelect={handleSelect}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          fallbackElement
        )}
      </div>
    </motion.div>
  );
};
