import type { Role } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/layout/Reveal";
import { cn } from "@/lib/utils";

interface ExperienceItemProps {
  role: Role;
  index: number;
}

/** Alternating vertical-timeline entry (two-sided on desktop, single column on mobile). */
export default function ExperienceItem({ role, index }: ExperienceItemProps) {
  const reverse = index % 2 === 1;

  return (
    <li className="relative mb-14 last:mb-0">
      {/* Timeline node */}
      <div
        className="absolute left-0 top-1.5 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2"
        aria-hidden="true"
      />

      <Reveal
        variant={reverse ? "left" : "right"}
        className={cn(
          "md:flex md:items-start md:justify-between",
          reverse && "md:flex-row-reverse",
        )}
      >
        {/* Meta — date, role, company */}
        <div className={cn("pb-3 md:w-5/12 md:pb-0", !reverse && "md:text-right")}>
          <p className="mb-1.5 font-code-sm text-code-sm text-primary">
            {role.period}
          </p>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            {role.title}
          </h3>
          <p className="mt-0.5 font-body-md text-body-md text-on-surface-variant">
            {role.company}
          </p>
        </div>

        {/* Detail card */}
        <div className="rounded-2xl border border-outline-variant/40 bg-surface p-6 transition-all duration-200 hover:border-primary/30 hover:shadow-elevation-2 md:w-5/12">
          <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
            {role.description}
          </p>
          {role.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {role.tags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </li>
  );
}
