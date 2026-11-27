import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  EDITORIAL_EASE,
  MOTION_TIMING,
  VIEWPORT_ONCE,
  editorialTransition,
  fadeUpVariants,
  imageMaskVariants,
  lineRevealVariants,
  staggerContainerVariants,
} from '@/lib/motion';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
}

/**
 * Viewport-triggered section / block reveal with smooth upward motion.
 * Automatically disables transform motion when `prefers-reduced-motion` is enabled.
 */
export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = '',
  delay = 0,
  stagger = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={stagger ? staggerContainerVariants : fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={stagger ? undefined : editorialTransition(MOTION_TIMING.section, delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Child item coordinated with `SectionReveal stagger`.
 */
export const RevealItem: React.FC<RevealItemProps> = ({ children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={fadeUpVariants} className={className}>
      {children}
    </motion.div>
  );
};

interface MaskImageRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Editorial curtain mask reveal for museum photography and plates.
 */
export const MaskImageReveal: React.FC<MaskImageRevealProps> = ({
  children,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      variants={imageMaskVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.045 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: MOTION_TIMING.hero, ease: EDITORIAL_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface StaggeredQuoteProps {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
}

/**
 * Staggered line-by-line reveal for pull quotes and poetic statements.
 */
export const StaggeredQuote: React.FC<StaggeredQuoteProps> = ({
  lines,
  className = '',
  lineClassName = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <blockquote className={className}>
        {lines.map((line) => (
          <span key={line} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </blockquote>
    );
  }

  return (
    <motion.blockquote
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.14, delayChildren: 0.08 },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden">
          <motion.span variants={lineRevealVariants} className={`block ${lineClassName}`}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.blockquote>
  );
};

interface GentleParallaxProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}

/**
 * Gentle scroll-linked vertical parallax wrapper for hero photography.
 */
export const GentleParallax: React.FC<GentleParallaxProps> = ({
  children,
  className = '',
  distance = 48,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : distance]);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-[108%] -top-[4%] relative">
        {children}
      </motion.div>
    </div>
  );
};
