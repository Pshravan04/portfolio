import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BlurTextRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'span';
  direction?: 'up' | 'right' | 'none';
}

export const BlurTextReveal: React.FC<BlurTextRevealProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  className = '',
  as = 'div',
  direction = 'up',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as];

  const initialOffset =
    direction === 'up' ? { y: 18, x: 0 } : direction === 'right' ? { x: 20, y: 0 } : { x: 0, y: 0 };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Component
      initial={{
        opacity: 0,
        filter: 'blur(8px)',
        ...initialOffset,
      }}
      animate={{
        opacity: 1,
        filter: 'blur(0px)',
        x: 0,
        y: 0,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
};
