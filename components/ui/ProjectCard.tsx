import { Link2, Terminal } from "lucide-react";

import type { Project } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevation-2">
      {/* Case-study visual — code-driven (tint + grid + monogram) */}
      <div
        className={cn(
          "relative h-52 overflow-hidden border-b border-outline-variant/30 sm:h-60",
          index % 2 === 0 ? "bg-primary-fixed" : "bg-secondary-fixed",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.02]",
            index % 2 === 0
              ? "bg-gradient-to-tr from-primary/15 to-transparent"
              : "bg-gradient-to-br from-tertiary/15 to-transparent",
          )}
          aria-hidden="true"
        />
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <span
          className="absolute inset-0 flex items-center justify-center font-headline-md text-[6.5rem] font-bold text-primary/15 transition-transform duration-500 ease-out group-hover:rotate-2"
          aria-hidden="true"
        >
          {project.monogram}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-headline-md text-headline-md text-on-surface">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 font-body-md text-body-md leading-relaxed text-on-surface-variant">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tags.slice(0, 4).map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-outline-variant/30 pt-5">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 min-h-[44px] font-label-caps text-label-caps font-semibold text-on-primary transition-all duration-200 hover:bg-primary-dark active:scale-[0.98]"
          >
            Live Demo
          </a>
          <div className="flex gap-2">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — live link`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-outline-variant/40 text-secondary transition-colors duration-200 hover:border-primary/40 hover:text-primary"
            >
              <Link2 className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — source code`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-outline-variant/40 text-secondary transition-colors duration-200 hover:border-primary/40 hover:text-primary"
            >
              <Terminal className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
