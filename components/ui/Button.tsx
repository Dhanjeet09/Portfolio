import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-label-caps text-label-caps font-semibold tracking-wide transition-all duration-200 select-none active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary shadow-sm shadow-primary/15 hover:bg-primary-dark",
  secondary:
    "border border-outline-variant bg-surface text-on-surface hover:border-primary/40 hover:bg-surface-container-low",
  ghost: "text-primary hover:bg-primary-fixed/40",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 min-h-[40px]",
  md: "px-5 py-2.5 min-h-[44px]",
  lg: "px-7 py-3.5 min-h-[48px]",
};

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={rest.type ?? "button"} className={classes} {...rest}>
      {children}
    </button>
  );
}
