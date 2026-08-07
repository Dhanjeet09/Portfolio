import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Enables the subtle editorial hover state (border + shadow). */
  hover?: boolean;
}

export default function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-outline-variant/40 bg-surface p-6",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevation-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
