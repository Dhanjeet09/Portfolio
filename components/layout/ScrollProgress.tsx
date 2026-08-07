"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, type MotionValue } from "motion/react";

function ProgressBar({ scaleX }: { scaleX: MotionValue<number> }) {
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-primary to-primary-fixed"
      style={{ scaleX }}
    />
  );
}

export default function ScrollProgress() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduceMotion) return null;

  return <ProgressBar scaleX={scaleX} />;
}
