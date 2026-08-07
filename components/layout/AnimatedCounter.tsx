"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
}

/**
 * Animates a numeric value from 0 to its final count when it enters the viewport.
 * Supports suffixes like "+" — the number counts up, then the suffix appears.
 * Non-numeric values (e.g. "∞") are rendered directly without animation.
 * Respects prefers-reduced-motion: sets final value immediately.
 */
export default function AnimatedCounter({
  value,
  duration = 1200,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);

  // Extract numeric part and suffix (e.g., "5+" → 5, "+")
  const match = value.match(/^(\d+)(.*)$/);
  const isNumeric = match !== null;
  const target = isNumeric ? parseInt(match![1], 10) : 0;
  const suffix = isNumeric ? match![2] : "";

  // For non-numeric values, never animate — just render the raw string.
  useEffect(() => {
    if (!isNumeric || target === 0) return;

    const el = ref.current;
    if (!el) return;

    // Check reduced motion preference — skip animation, set final value immediately
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setCount(target);
      hasAnimatedRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              rafRef.current = requestAnimationFrame(animate);
            }
          };

          rafRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, isNumeric]);

  // Non-numeric: render the raw value (no animation, no suffix splitting)
  if (!isNumeric) {
    return <span ref={ref} aria-live="polite" aria-atomic="true">{value}</span>;
  }

  return (
    <span ref={ref} aria-live="polite" aria-atomic="true">
      {count}
      {suffix}
    </span>
  );
}
