import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/** Compact pill used for technology tags and metadata. */
export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-outline-variant/40 bg-surface-container-low px-3 py-1 font-label-caps text-label-caps text-on-surface-variant",
        className,
      )}
    >
      {children}
    </span>
  );
}
