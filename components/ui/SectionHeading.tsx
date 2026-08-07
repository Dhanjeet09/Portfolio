import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.14em] text-primary">
        {eyebrow}
      </p>
      <h2 className="font-headline-lg text-headline-lg text-on-surface">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 font-body-lg text-body-lg leading-relaxed text-on-surface-variant",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
