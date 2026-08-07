import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names without conflicts.
 *
 * Usage across the app:
 *   className={cn("base", variant && "variant-class", className)}
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
