"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Reveal — scroll-triggered reveal via Framer Motion `whileInView`.   */
/* ease-out cubic-bezier(0.22, 1, 0.36, 1), 200–400ms. Optional        */
/* stagger children by 60–80ms. Respects reduced-motion.               */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealProps {
  children: React.ReactNode;
  /** Delay in seconds. */
  delay?: number;
  /** Vertical offset in px. */
  y?: number;
  duration?: number;
  className?: string;
  /** Wrapper element. */
  as?: keyof React.JSX.IntrinsicElements;
  /** Animate children in stagger (use on a container with <RevealChild>). */
  stagger?: boolean;
  staggerChildren?: number;
  once?: boolean;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (staggerChildren: number) => ({
    transition: { staggerChildren, delayChildren: 0.05 },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const MotionDiv = motion.div;

export function Reveal({
  children,
  delay = 0,
  y = 16,
  duration = 0.45,
  className,
  as: _as,
  stagger = false,
  staggerChildren = 0.07,
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (stagger) {
    return (
      <MotionDiv
        className={className}
        variants={containerVariants}
        custom={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.15, margin: "-40px" }}
      >
        {children}
      </MotionDiv>
    );
  }

  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15, margin: "-40px" }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </MotionDiv>
  );
}

/** Child of a `<Reveal stagger>` container; inherits stagger timing. */
export function RevealChild({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <MotionDiv variants={itemVariants} className={className}>
      {children}
    </MotionDiv>
  );
}
