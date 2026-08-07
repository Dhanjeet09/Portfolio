"use client";

import { motion, type TargetAndTransition } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "fade";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Transition delay in milliseconds. */
  delay?: number;
  /** Animation variant. Default: "up" */
  variant?: RevealVariant;
  /** If true, stagger children with 40ms delay each */
  stagger?: boolean;
}

const variantMap: Record<
  RevealVariant,
  { hidden: TargetAndTransition; visible: TargetAndTransition }
> = {
  up: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

/**
 * Scroll-triggered reveal wrapper built on framer-motion.
 *
 * - Animates once per element (`viewport once`).
 * - Supports multiple animation variants for spatial variety.
 * - Respects `prefers-reduced-motion`: content is always visible, no animation.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  stagger = false,
}: RevealProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduceMotion) {
    return (
      <div data-reveal className={className}>
        {children}
      </div>
    );
  }

  const { hidden, visible } = variantMap[variant];

  if (stagger) {
    return (
      <motion.div
        data-reveal
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.04,
              delayChildren: delay / 1000,
            },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-reveal
      className={className}
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motion child item for use inside a stagger parent.
 */
export function RevealItem({
  children,
  className = "",
  variant = "up",
}: Omit<RevealProps, "delay" | "stagger">) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const { hidden, visible } = variantMap[variant];

  return (
    <motion.div
      className={className}
      variants={{
        hidden,
        visible: { ...visible, transition: { duration: 0.4, ease: "easeOut" } },
      }}
    >
      {children}
    </motion.div>
  );
}
