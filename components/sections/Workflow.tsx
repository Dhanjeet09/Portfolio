import { Code2, DraftingCompass, Rocket, Search, type LucideIcon } from "lucide-react";

import { workflow } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  Search,
  DraftingCompass,
  Code2,
  Rocket,
};

export default function Workflow() {
  return (
    <section id="workflow" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <SectionHeading
        eyebrow={workflow.eyebrow}
        title={workflow.heading}
        className="mb-14"
      />

      <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {workflow.steps.map((step, i) => {
          const Icon = iconMap[step.icon] ?? Code2;
          return (
            <Reveal key={step.title} delay={i * 80}>
              <li className="group relative h-full rounded-2xl border border-outline-variant/40 bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevation-2">
                <span
                  className="font-code-sm text-code-sm font-semibold tracking-widest text-primary/60"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon
                  className="mb-5 mt-4 h-6 w-6 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mb-2 font-headline-md text-headline-md text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
